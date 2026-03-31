import bcrypt from "bcryptjs";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { dbExecute, dbQuery } from "@/lib/db";
import type { CurrentUser, UserRole } from "@/lib/types";

const SESSION_COOKIE = "education_portal_session";

type SessionPayload = {
  userId: number;
  email: string;
  role: UserRole;
  name: string;
};

function getSecretKey() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("Missing required environment variable: JWT_SECRET");
  }

  return new TextEncoder().encode(secret);
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function createSession(user: CurrentUser) {
  const token = await new SignJWT({
    userId: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  } satisfies SessionPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, getSecretKey());

    return {
      id: Number(payload.userId),
      email: String(payload.email),
      role: payload.role as UserRole,
      name: String(payload.name),
    } satisfies CurrentUser;
  } catch {
    return null;
  }
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function requireAdmin() {
  const user = await requireUser();

  if (user.role !== "admin") {
    redirect("/");
  }

  return user;
}

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  const existing = await dbQuery<
    ({ id: number } & Record<string, unknown>)[]
  >("SELECT id FROM users WHERE email = :email LIMIT 1", {
    email: data.email,
  });

  if (existing.length > 0) {
    throw new Error("Bu email bilen ulanyjy eýýäm bar.");
  }

  const passwordHash = await hashPassword(data.password);
  const result = await dbExecute(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES (:name, :email, :passwordHash, 'student')`,
    {
      name: data.name,
      email: data.email,
      passwordHash,
    }
  );

  const insertId = "insertId" in result ? Number(result.insertId) : 0;

  return {
    id: insertId,
    name: data.name,
    email: data.email,
    role: "student" as const,
  };
}

export async function authenticateUser(email: string, password: string) {
  const users = await dbQuery<
    ({
      id: number;
      name: string;
      email: string;
      password_hash: string;
      role: UserRole;
    } & Record<string, unknown>)[]
  >(
    `SELECT id, name, email, password_hash, role
     FROM users
     WHERE email = :email
     LIMIT 1`,
    { email }
  );

  const user = users[0];

  if (!user) {
    throw new Error("Email ýa-da parol nädogry.");
  }

  const isValid = await verifyPassword(password, user.password_hash);

  if (!isValid) {
    throw new Error("Email ýa-da parol nädogry.");
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  } satisfies CurrentUser;
}
