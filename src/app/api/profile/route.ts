import { requireUser } from "@/lib/auth";
import { getProfileCourses } from "@/lib/data";

export async function GET() {
  const user = await requireUser();
  const courses = await getProfileCourses(user.id);

  return Response.json({
    user,
    courses,
  });
}
