import type { NextRequest } from "next/server";

import { requireAdmin } from "@/lib/auth";
import { jsonError, jsonSuccess } from "@/lib/api";
import { createCourse, getCourses } from "@/lib/data";
import { courseSchema } from "@/lib/validators";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("q") ?? undefined;
  const level = request.nextUrl.searchParams.get("level") ?? undefined;

  try {
    const courses = await getCourses({ search, level });
    return Response.json({ courses });
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Kurslar alnyp bilinmedi.",
      500
    );
  }
}

export async function POST(request: Request) {
  try {
    const admin = await requireAdmin();
    const body = await request.json();
    const parsed = courseSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Maglumat nädogry.");
    }

    await createCourse({
      ...parsed.data,
      createdBy: admin.id,
    });

    return jsonSuccess({}, 201);
  } catch (error) {
    return jsonError(
      error instanceof Error ? error.message : "Kurs döredilmedi.",
      400
    );
  }
}
