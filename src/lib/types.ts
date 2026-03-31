export type UserRole = "student" | "admin";

export type CurrentUser = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
};

export type LessonSummary = {
  id: number;
  courseId: number;
  title: string;
  description: string;
  contentType: "text" | "video" | "file";
  contentBody: string;
  sortOrder: number;
};

export type CourseSummary = {
  id: number;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: "beginner" | "intermediate" | "advanced";
  thumbnailUrl: string | null;
  lessonCount: number;
  enrollmentCount: number;
};

export type CourseDetail = CourseSummary & {
  lessons: LessonSummary[];
  isEnrolled: boolean;
};

export type ProfileCourse = CourseSummary & {
  enrolledAt: string;
};

export type AdminCourse = CourseSummary & {
  lessons: LessonSummary[];
};
