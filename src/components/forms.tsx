"use client";

import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import type { AdminCourse, LessonSummary } from "@/lib/types";

type AuthFormProps = {
  mode: "login" | "register";
};

type AdminPanelProps = {
  courses: AdminCourse[];
};

function levelLabel(level: AdminCourse["level"] | LessonSummary["contentType"]) {
  if (level === "beginner") {
    return "Başlangyç";
  }

  if (level === "intermediate") {
    return "Orta dereje";
  }

  if (level === "advanced") {
    return "Ýokary dereje";
  }

  return level;
}

const controlClassName =
  "rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100";

const primaryButtonClassName =
  "inline-flex items-center justify-center rounded-2xl bg-sky-600 px-5 py-3 font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-400";

const darkButtonClassName =
  "inline-flex items-center justify-center rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:bg-slate-400";

const dangerButtonClassName =
  "inline-flex items-center justify-center rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:bg-red-300";

async function readJson(response: Response) {
  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
    success?: boolean;
    redirectTo?: string;
  };

  if (!response.ok) {
    throw new Error(data.error ?? "Haýyş ýerine ýetirilmän galdy.");
  }

  return data;
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string | number | null;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
      {label}
      <input
        name={name}
        type={type}
        defaultValue={defaultValue ?? ""}
        required={required}
        className={controlClassName}
      />
    </label>
  );
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const data = await readJson(
        await fetch(`/api/auth/${mode}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      );

      router.push(data.redirectTo ?? "/profile");
      router.refresh();
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Näsazlyk ýüze çykdy."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-4xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
    >
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
          {mode === "login" ? "Giriş paneli" : "Talyp hasaba alnyşy"}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          {mode === "login" ? "Akkauntyňyza giriň" : "Täze akkaunt dörediň"}
        </h2>
      </div>
      {mode === "register" ? <Field label="Ady" name="name" /> : null}
      <Field label="Email" name="email" type="email" />
      <Field label="Parol" name="password" type="password" />

      {error ? (
        <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className={`w-full ${primaryButtonClassName}`}
      >
        {pending
          ? "Garaşyň..."
          : mode === "login"
            ? "Ulgama Gir"
            : "Hasaba Dur"}
      </button>
    </form>
  );
}

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleLogout() {
    setPending(true);

    try {
      await readJson(
        await fetch("/api/auth/logout", {
          method: "POST",
        })
      );
      router.push("/");
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={pending}
      className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-600 hover:text-sky-700 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Çykylýar..." : "Çyk"}
    </button>
  );
}

export function EnrollButton({ courseId }: { courseId: number }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function handleEnroll() {
    setPending(true);
    setMessage("");

    try {
      const data = await readJson(
        await fetch(`/api/courses/${courseId}/enroll`, {
          method: "POST",
        })
      );

      setMessage(data.success ? "Kursa üstünlikli ýazyladyňyz." : "");
      router.refresh();
    } catch (enrollError) {
      setMessage(
        enrollError instanceof Error ? enrollError.message : "Näsazlyk boldy."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleEnroll}
        disabled={pending}
        className={`w-full sm:w-auto ${primaryButtonClassName}`}
      >
        {pending ? "Garaşyň..." : "Kursa Ýazyl"}
      </button>
      {message ? <p className="text-sm leading-6 text-slate-600">{message}</p> : null}
    </div>
  );
}

function CourseCard({
  course,
  expanded,
  onToggle,
}: {
  course: AdminCourse;
  expanded: boolean;
  onToggle: () => void;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleCourseUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      await readJson(
        await fetch(`/api/courses/${course.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      );
      setMessage("Kurs täzelendi.");
      router.refresh();
    } catch (updateError) {
      setMessage(
        updateError instanceof Error ? updateError.message : "Ýalňyşlyk ýüze çykdy."
      );
    } finally {
      setPending(false);
    }
  }

  async function handleCourseDelete() {
    if (!window.confirm("Bu kurs pozulsynmy?")) {
      return;
    }

    setPending(true);
    setMessage("");

    try {
      await readJson(
        await fetch(`/api/courses/${course.id}`, {
          method: "DELETE",
        })
      );
      router.refresh();
    } catch (deleteError) {
      setMessage(
        deleteError instanceof Error ? deleteError.message : "Pozup bolmady."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="rounded-4xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h4 className="text-xl font-semibold text-slate-950">{course.title}</h4>
            <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
              {levelLabel(course.level)}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {course.category}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span>{course.slug}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>{course.lessons.length} sapak</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 sm:inline-flex">
            {expanded ? "Ýyg" : "Aç"}
          </span>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
            <ChevronDown
              className={`h-5 w-5 transition-transform ${expanded ? "rotate-180" : ""}`}
            />
          </div>
        </div>
      </button>

      {expanded ? (
        <div className="space-y-5 border-t border-slate-200 px-6 py-6">
          <form onSubmit={handleCourseUpdate} className="grid gap-4 md:grid-cols-2">
            <input type="hidden" name="id" value={course.id} />
            <Field label="Kurs ady" name="title" defaultValue={course.title} />
            <Field label="Slug" name="slug" defaultValue={course.slug} />
            <Field
              label="Kategoriýa"
              name="category"
              defaultValue={course.category}
            />
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Dereje
              <select
                name="level"
                defaultValue={course.level}
                className={controlClassName}
              >
                <option value="beginner">beginner</option>
                <option value="intermediate">intermediate</option>
                <option value="advanced">advanced</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 md:col-span-2">
              Surat URL
              <input
                name="thumbnailUrl"
                defaultValue={course.thumbnailUrl ?? ""}
                className={controlClassName}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 md:col-span-2">
              Düşündiriş
              <textarea
                name="description"
                defaultValue={course.description}
                rows={4}
                className={controlClassName}
              />
            </label>
            <div className="flex flex-wrap gap-3 md:col-span-2">
              <button
                type="submit"
                disabled={pending}
                className={darkButtonClassName}
              >
                {pending ? "Täzelenýär..." : "Kursy Täzele"}
              </button>
              <button
                type="button"
                onClick={handleCourseDelete}
                disabled={pending}
                className={dangerButtonClassName}
              >
                Kursy Poz
              </button>
            </div>
          </form>

          {message ? <p className="text-sm text-slate-600">{message}</p> : null}

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h4 className="text-lg font-semibold text-slate-900">Sapaklar</h4>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {course.lessons.length} sany
              </span>
            </div>
            {course.lessons.length === 0 ? (
              <p className="text-sm text-slate-500">Bu kursda heniz sapak ýok.</p>
            ) : (
              course.lessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} courseId={course.id} />
              ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function LessonCard({
  lesson,
  courseId,
}: {
  lesson: LessonSummary;
  courseId: number;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLessonUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      await readJson(
        await fetch(`/api/lessons/${lesson.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      );
      setMessage("Sapak täzelendi.");
      router.refresh();
    } catch (updateError) {
      setMessage(
        updateError instanceof Error ? updateError.message : "Täzeläp bolmady."
      );
    } finally {
      setPending(false);
    }
  }

  async function handleLessonDelete() {
    if (!window.confirm("Bu sapak pozulsynmy?")) {
      return;
    }

    setPending(true);
    setMessage("");

    try {
      await readJson(
        await fetch(`/api/lessons/${lesson.id}`, {
          method: "DELETE",
        })
      );
      router.refresh();
    } catch (deleteError) {
      setMessage(
        deleteError instanceof Error ? deleteError.message : "Pozup bolmady."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={handleLessonUpdate}
      className="grid gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4"
    >
      <input type="hidden" name="courseId" value={courseId} />
      <Field label="Sapak ady" name="title" defaultValue={lesson.title} />
      <Field
        label="Sort tertibi"
        name="sortOrder"
        type="number"
        defaultValue={lesson.sortOrder}
      />
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Material görnüşi
        <select
          name="contentType"
          defaultValue={lesson.contentType}
          className={controlClassName}
        >
          <option value="text">text</option>
          <option value="video">video</option>
          <option value="file">file</option>
        </select>
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Gysga düşündiriş
        <textarea
          name="description"
          defaultValue={lesson.description}
          rows={2}
          className={controlClassName}
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Material
        <textarea
          name="contentBody"
          defaultValue={lesson.contentBody}
          rows={4}
          className={controlClassName}
        />
      </label>
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pending}
          className={darkButtonClassName}
        >
          {pending ? "Garaşyň..." : "Sapagy Täzele"}
        </button>
        <button
          type="button"
          onClick={handleLessonDelete}
          disabled={pending}
          className={dangerButtonClassName}
        >
          Sapagy Poz
        </button>
      </div>
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
    </form>
  );
}

export function AdminPanel({ courses }: AdminPanelProps) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [query, setQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [expandedCourseId, setExpandedCourseId] = useState<number | null>(
    courses[0]?.id ?? null
  );

  const filteredCourses = courses.filter((course) => {
    const matchesQuery =
      query.trim().length === 0 ||
      course.title.toLowerCase().includes(query.toLowerCase()) ||
      course.category.toLowerCase().includes(query.toLowerCase()) ||
      course.slug.toLowerCase().includes(query.toLowerCase());

    const matchesLevel = levelFilter.length === 0 || course.level === levelFilter;

    return matchesQuery && matchesLevel;
  });

  useEffect(() => {
    if (filteredCourses.length === 0) {
      setExpandedCourseId(null);
      return;
    }

    if (!filteredCourses.some((course) => course.id === expandedCourseId)) {
      setExpandedCourseId(filteredCourses[0].id);
    }
  }, [expandedCourseId, filteredCourses]);

  async function handleCreateCourse(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      await readJson(
        await fetch("/api/courses", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      );
      setMessage("Täze kurs döredildi.");
      event.currentTarget.reset();
      router.refresh();
    } catch (createError) {
      setMessage(
        createError instanceof Error ? createError.message : "Kurs döredilmedi."
      );
    } finally {
      setPending(false);
    }
  }

  async function handleCreateLesson(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      await readJson(
        await fetch("/api/lessons", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      );
      setMessage("Täze sapak döredildi.");
      event.currentTarget.reset();
      router.refresh();
    } catch (createError) {
      setMessage(
        createError instanceof Error ? createError.message : "Sapak döredilmedi."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-2">
        <form
          onSubmit={handleCreateCourse}
          className="space-y-4 rounded-4xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
              Quick action
            </p>
            <h3 className="text-xl font-semibold text-slate-900">Kurs goş</h3>
          </div>
          <Field label="Kurs ady" name="title" />
          <Field label="Slug" name="slug" />
          <Field label="Kategoriýa" name="category" />
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Dereje
            <select
              name="level"
              defaultValue="beginner"
              className={controlClassName}
            >
              <option value="beginner">beginner</option>
              <option value="intermediate">intermediate</option>
              <option value="advanced">advanced</option>
            </select>
          </label>
          <Field
            label="Surat URL"
            name="thumbnailUrl"
            required={false}
          />
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Düşündiriş
            <textarea
              name="description"
              rows={4}
              required
              className={controlClassName}
            />
          </label>
          <button
            type="submit"
            disabled={pending}
            className={primaryButtonClassName}
          >
            {pending ? "Garaşyň..." : "Kurs Döret"}
          </button>
        </form>

        <form
          onSubmit={handleCreateLesson}
          className="space-y-4 rounded-4xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
              Quick action
            </p>
            <h3 className="text-xl font-semibold text-slate-900">Sapak goş</h3>
          </div>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Kurs
            <select
              name="courseId"
              className={controlClassName}
            >
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </label>
          <Field label="Sapak ady" name="title" />
          <Field label="Sort tertibi" name="sortOrder" type="number" />
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Material görnüşi
            <select
              name="contentType"
              defaultValue="text"
              className={controlClassName}
            >
              <option value="text">text</option>
              <option value="video">video</option>
              <option value="file">file</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Gysga düşündiriş
            <textarea
              name="description"
              rows={2}
              required
              className={controlClassName}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Material
            <textarea
              name="contentBody"
              rows={5}
              required
              className={controlClassName}
            />
          </label>
          <button
            type="submit"
            disabled={pending}
            className={darkButtonClassName}
          >
            {pending ? "Garaşyň..." : "Sapak Döret"}
          </button>
        </form>
      </div>

      {message ? (
        <p className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
          {message}
        </p>
      ) : null}

      <div className="space-y-6">
        <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">
                Management list
              </p>
              <h3 className="text-2xl font-semibold text-slate-950">
                Bar bolan kurslary dolandyrmak
              </h3>
            </div>
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Kurs ýa-da kategoriýa boýunça gözle"
                className={controlClassName}
              />
              <select
                value={levelFilter}
                onChange={(event) => setLevelFilter(event.target.value)}
                className={controlClassName}
              >
                <option value="">Ähli derejeler</option>
                <option value="beginner">Başlangyç</option>
                <option value="intermediate">Orta dereje</option>
                <option value="advanced">Ýokary dereje</option>
              </select>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-3xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  <th className="px-4 py-3 font-semibold">Kurs</th>
                  <th className="px-4 py-3 font-semibold">Kategoriýa</th>
                  <th className="px-4 py-3 font-semibold">Dereje</th>
                  <th className="px-4 py-3 font-semibold">Sapak</th>
                  <th className="px-4 py-3 font-semibold">Geçiş</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-sm text-slate-700">
                {filteredCourses.map((course) => (
                  <tr key={course.id}>
                    <td className="px-4 py-4">
                      <div className="font-semibold text-slate-950">{course.title}</div>
                      <div className="mt-1 text-xs text-slate-500">{course.slug}</div>
                    </td>
                    <td className="px-4 py-4">{course.category}</td>
                    <td className="px-4 py-4">{levelLabel(course.level)}</td>
                    <td className="px-4 py-4">{course.lessons.length}</td>
                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCourseId((current) =>
                            current === course.id ? null : course.id
                          )
                        }
                        className="font-semibold text-sky-700"
                      >
                        Redaktirle
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredCourses.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                      Gözlegiňize laýyk kurs tapylmady.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        {filteredCourses.map((course) => (
          <div key={course.id} id={`course-${course.id}`}>
            <CourseCard
              course={course}
              expanded={expandedCourseId === course.id}
              onToggle={() =>
                setExpandedCourseId((current) =>
                  current === course.id ? null : course.id
                )
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
