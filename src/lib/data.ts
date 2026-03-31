import type { RowDataPacket } from "mysql2";

import { dbExecute, dbQuery } from "@/lib/db";
import type {
  AdminCourse,
  CourseDetail,
  CourseSummary,
  LessonSummary,
  ProfileCourse,
} from "@/lib/types";

type CourseRow = RowDataPacket & {
  id: number;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: "beginner" | "intermediate" | "advanced";
  thumbnail_url: string | null;
  lesson_count: number;
  enrollment_count: number;
};

type LessonRow = RowDataPacket & {
  id: number;
  course_id: number;
  title: string;
  description: string;
  content_type: "text" | "video" | "file";
  content_body: string;
  sort_order: number;
};

function mapCourse(row: CourseRow): CourseSummary {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    description: row.description,
    category: row.category,
    level: row.level,
    thumbnailUrl: row.thumbnail_url,
    lessonCount: Number(row.lesson_count ?? 0),
    enrollmentCount: Number(row.enrollment_count ?? 0),
  };
}

function mapLesson(row: LessonRow): LessonSummary {
  return {
    id: row.id,
    courseId: row.course_id,
    title: row.title,
    description: row.description,
    contentType: row.content_type,
    contentBody: row.content_body,
    sortOrder: row.sort_order,
  };
}

const courseSelect = `
  SELECT
    c.id,
    c.title,
    c.slug,
    c.description,
    c.category,
    c.level,
    c.thumbnail_url,
    COUNT(DISTINCT l.id) AS lesson_count,
    COUNT(DISTINCT e.id) AS enrollment_count
  FROM courses c
  LEFT JOIN lessons l ON l.course_id = c.id
  LEFT JOIN enrollments e ON e.course_id = c.id
`;

export async function getFeaturedCourses(limit = 3) {
  const rows = await dbQuery<CourseRow[]>(
    `${courseSelect}
     GROUP BY c.id
     ORDER BY enrollment_count DESC, c.created_at DESC
     LIMIT :limit`,
    { limit }
  );

  return rows.map(mapCourse);
}

export async function getCourses(filters?: {
  search?: string;
  level?: string;
}) {
  const params: Record<string, unknown> = {};
  const conditions: string[] = [];

  if (filters?.search) {
    params.search = `%${filters.search}%`;
    conditions.push(
      "(c.title LIKE :search OR c.description LIKE :search OR c.category LIKE :search)"
    );
  }

  if (filters?.level) {
    params.level = filters.level;
    conditions.push("c.level = :level");
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const rows = await dbQuery<CourseRow[]>(
    `${courseSelect}
     ${whereClause}
     GROUP BY c.id
     ORDER BY c.created_at DESC`,
    params
  );

  return rows.map(mapCourse);
}

export async function getCourseBySlug(slug: string, userId?: number | null) {
  const courseRows = await dbQuery<CourseRow[]>(
    `${courseSelect}
     WHERE c.slug = :slug
     GROUP BY c.id
     LIMIT 1`,
    { slug }
  );

  const course = courseRows[0];

  if (!course) {
    return null;
  }

  const lessons = await dbQuery<LessonRow[]>(
    `SELECT id, course_id, title, description, content_type, content_body, sort_order
     FROM lessons
     WHERE course_id = :courseId
     ORDER BY sort_order ASC, id ASC`,
    { courseId: course.id }
  );

  let isEnrolled = false;

  if (userId) {
    const enrollmentRows = await dbQuery<(RowDataPacket & { total: number })[]>(
      `SELECT COUNT(*) AS total
       FROM enrollments
       WHERE user_id = :userId AND course_id = :courseId`,
      { userId, courseId: course.id }
    );
    isEnrolled = Number(enrollmentRows[0]?.total ?? 0) > 0;
  }

  return {
    ...mapCourse(course),
    lessons: lessons.map(mapLesson),
    isEnrolled,
  } satisfies CourseDetail;
}

export async function getCourseById(id: number) {
  const rows = await dbQuery<CourseRow[]>(
    `${courseSelect}
     WHERE c.id = :id
     GROUP BY c.id
     LIMIT 1`,
    { id }
  );

  const course = rows[0];
  return course ? mapCourse(course) : null;
}

export async function getLessonById(id: number) {
  const lessonRows = await dbQuery<LessonRow[]>(
    `SELECT id, course_id, title, description, content_type, content_body, sort_order
     FROM lessons
     WHERE id = :id
     LIMIT 1`,
    { id }
  );

  const lesson = lessonRows[0];
  if (!lesson) {
    return null;
  }

  const courseRows = await dbQuery<CourseRow[]>(
    `${courseSelect}
     WHERE c.id = :courseId
     GROUP BY c.id
     LIMIT 1`,
    { courseId: lesson.course_id }
  );

  const course = courseRows[0];

  return {
    lesson: mapLesson(lesson),
    course: course ? mapCourse(course) : null,
  };
}

export async function getProfileCourses(userId: number) {
  const rows = await dbQuery<
    (CourseRow & { enrolled_at: string })[]
  >(
    `SELECT
       c.id,
       c.title,
       c.slug,
       c.description,
       c.category,
       c.level,
       c.thumbnail_url,
       COUNT(DISTINCT l.id) AS lesson_count,
       COUNT(DISTINCT e2.id) AS enrollment_count,
       MAX(e.enrolled_at) AS enrolled_at
     FROM enrollments e
     INNER JOIN courses c ON c.id = e.course_id
     LEFT JOIN lessons l ON l.course_id = c.id
     LEFT JOIN enrollments e2 ON e2.course_id = c.id
     WHERE e.user_id = :userId
     GROUP BY c.id
     ORDER BY enrolled_at DESC`,
    { userId }
  );

  return rows.map((row) => ({
    ...mapCourse(row),
    enrolledAt: row.enrolled_at,
  })) satisfies ProfileCourse[];
}

export async function getAdminCourses() {
  const courses = await getCourses();

  if (courses.length === 0) {
    return [] as AdminCourse[];
  }

  const lessons = await dbQuery<LessonRow[]>(
    `SELECT id, course_id, title, description, content_type, content_body, sort_order
     FROM lessons
     ORDER BY course_id ASC, sort_order ASC, id ASC`
  );

  const lessonMap = new Map<number, LessonSummary[]>();

  for (const lesson of lessons.map(mapLesson)) {
    const list = lessonMap.get(lesson.courseId) ?? [];
    list.push(lesson);
    lessonMap.set(lesson.courseId, list);
  }

  return courses.map((course) => ({
    ...course,
    lessons: lessonMap.get(course.id) ?? [],
  }));
}

export async function createCourse(data: {
  title: string;
  slug: string;
  description: string;
  category: string;
  level: "beginner" | "intermediate" | "advanced";
  thumbnailUrl?: string;
  createdBy: number;
}) {
  await dbExecute(
    `INSERT INTO courses
      (title, slug, description, category, level, thumbnail_url, created_by)
     VALUES
      (:title, :slug, :description, :category, :level, :thumbnailUrl, :createdBy)`,
    {
      ...data,
      thumbnailUrl: data.thumbnailUrl || null,
    }
  );
}

export async function updateCourse(
  id: number,
  data: {
    title: string;
    slug: string;
    description: string;
    category: string;
    level: "beginner" | "intermediate" | "advanced";
    thumbnailUrl?: string;
  }
) {
    await dbExecute(
      `UPDATE courses
       SET
         title = :title,
         slug = :slug,
         description = :description,
         category = :category,
         level = :level,
         thumbnail_url = :thumbnailUrl,
         updated_at = CURRENT_TIMESTAMP
       WHERE id = :id`,
      {
        id,
        ...data,
        thumbnailUrl: data.thumbnailUrl || null,
      }
    );
}

export async function deleteCourse(id: number) {
  await dbExecute("DELETE FROM courses WHERE id = :id", { id });
}

export async function createLesson(data: {
  courseId: number;
  title: string;
  description: string;
  contentType: "text" | "video" | "file";
  contentBody: string;
  sortOrder: number;
}) {
  await dbExecute(
    `INSERT INTO lessons
      (course_id, title, description, content_type, content_body, sort_order)
     VALUES
      (:courseId, :title, :description, :contentType, :contentBody, :sortOrder)`,
    data
  );
}

export async function updateLesson(
  id: number,
  data: {
    courseId: number;
    title: string;
    description: string;
    contentType: "text" | "video" | "file";
    contentBody: string;
    sortOrder: number;
  }
) {
  await dbExecute(
    `UPDATE lessons
     SET
       course_id = :courseId,
       title = :title,
       description = :description,
       content_type = :contentType,
       content_body = :contentBody,
       sort_order = :sortOrder,
       updated_at = CURRENT_TIMESTAMP
     WHERE id = :id`,
    {
      id,
      ...data,
    }
  );
}

export async function deleteLesson(id: number) {
  await dbExecute("DELETE FROM lessons WHERE id = :id", { id });
}

export async function enrollInCourse(userId: number, courseId: number) {
  await dbExecute(
    `INSERT INTO enrollments (user_id, course_id)
     VALUES (:userId, :courseId)
     ON DUPLICATE KEY UPDATE enrolled_at = enrolled_at`,
    { userId, courseId }
  );
}
