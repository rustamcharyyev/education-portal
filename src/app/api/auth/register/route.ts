import { createSession, registerUser } from "@/lib/auth";
import { jsonError, jsonSuccess } from "@/lib/api";
import { registerSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Maglumat nädogry.");
    }

    const user = await registerUser(parsed.data);
    await createSession(user);

    return jsonSuccess(
      {
        user,
        redirectTo: "/profile",
      },
      201
    );
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Ulanyjy döredilmedi."
    );
  }
}
