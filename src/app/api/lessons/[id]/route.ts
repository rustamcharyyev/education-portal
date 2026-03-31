import { requireAdmin } from "@/lib/auth";
import { jsonError, jsonSuccess } from "@/lib/api";
import { deleteLesson, getLessonById, updateLesson } from "@/lib/data";
import { lessonSchema } from "@/lib/validators";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const data = await getLessonById(Number(id));

  if (!data) {
    return jsonError("Sapak tapylmady.", 404);
  }

  return Response.json(data);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = await request.json();
    const parsed = lessonSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Maglumat nädogry.");
    }

    await updateLesson(Number(id), parsed.data);
    return jsonSuccess();
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Sapak täzelenmedi."
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    await deleteLesson(Number(id));
    return jsonSuccess();
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Sapak pozulmady."
    );
  }
}
