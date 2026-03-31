import mysql, { type Pool } from "mysql2/promise";

declare global {
  var __educationPortalPool: Pool | undefined;
}

function getRequiredEnv(name: string) {
  const value = process.env[name];

  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function getPool() {
  if (!globalThis.__educationPortalPool) {
    globalThis.__educationPortalPool = mysql.createPool({
      host: getRequiredEnv("DB_HOST"),
      port: Number(process.env.DB_PORT ?? 3306),
      user: getRequiredEnv("DB_USER"),
      password: getRequiredEnv("DB_PASSWORD"),
      database: getRequiredEnv("DB_NAME"),
      connectionLimit: 10,
      waitForConnections: true,
      queueLimit: 0,
      namedPlaceholders: true,
    });
  }

  return globalThis.__educationPortalPool;
}

export async function dbQuery<T>(
  query: string,
  params?: unknown
) {
  const [rows] = await getPool().query(query, params as never);
  return rows as T;
}

export async function dbExecute(
  query: string,
  params?: unknown
) {
  const [result] = await getPool().execute(query, params as never);
  return result;
}
