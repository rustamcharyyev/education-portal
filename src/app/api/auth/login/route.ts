import { authenticateUser, createSession } from "@/lib/auth";
import { jsonError, jsonSuccess } from "@/lib/api";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Maglumat nädogry.");
    }

    const user = await authenticateUser(parsed.data.email, parsed.data.password);
    await createSession(user);

    return jsonSuccess({
      user,
      redirectTo: user.role === "admin" ? "/admin" : "/profile",
    });
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Giriş başartmady.",
      401
    );
  }
}
