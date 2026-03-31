import { requireUser } from "@/lib/auth";
import { jsonError, jsonSuccess } from "@/lib/api";
import { enrollInCourse } from "@/lib/data";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireUser();
    const { id } = await params;
    await enrollInCourse(user.id, Number(id));
    return jsonSuccess();
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Kursa ýazylmady."
    );
  }
}
