import { requireAdmin } from "@/lib/auth";
import { jsonError, jsonSuccess } from "@/lib/api";
import { createLesson } from "@/lib/data";
import { lessonSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    const parsed = lessonSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Maglumat nädogry.");
    }

    await createLesson(parsed.data);
    return jsonSuccess({}, 201);
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Sapak döredilmedi."
    );
  }
}
