import { requireAdmin } from "@/lib/auth";
import { jsonError, jsonSuccess } from "@/lib/api";
import { deleteCourse, getCourseById, updateCourse } from "@/lib/data";
import { courseSchema } from "@/lib/validators";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const course = await getCourseById(Number(id));

  if (!course) {
    return jsonError("Kurs tapylmady.", 404);
  }

  return Response.json({ course });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = await request.json();
    const parsed = courseSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Maglumat nädogry.");
    }

    await updateCourse(Number(id), parsed.data);
    return jsonSuccess();
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Kurs täzelenmedi."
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
    await deleteCourse(Number(id));
    return jsonSuccess();
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Kurs pozulmady."
    );
  }
}
