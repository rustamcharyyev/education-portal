import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, FileText, PlayCircle } from "lucide-react";

import { SectionHeading, StaffShowcase } from "@/components/site-ui";
import { getLessonById } from "@/lib/data";

export const dynamic = "force-dynamic";

function LessonMaterial({
  contentType,
  contentBody,
}: {
  contentType: "text" | "video" | "file";
  contentBody: string;
}) {
  if (contentType === "video") {
    return (
      <div className="aspect-video overflow-hidden rounded-3xl border border-slate-200 bg-black">
        <iframe
          src={contentBody}
          title="Lesson video"
          className="h-full w-full"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (contentType === "file") {
    return (
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-sm text-slate-600">
          Bu sapak faýl görnüşinde paýlaşyldy.
        </p>
        <a
          href={contentBody}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white"
        >
          Faýly aç
        </a>
      </div>
    );
  }

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-8 leading-8 text-slate-700 whitespace-pre-wrap">
      {contentBody}
    </article>
  );
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getLessonById(Number(id));

  if (!data || !data.course) {
    notFound();
  }

  const { lesson, course } = data;

  return (
    <div className="container-page space-y-10">
      <section className="section-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <Link href="/courses" className="font-medium text-sky-700">
            Kurslar
          </Link>
          <span>/</span>
          <Link
            href={`/courses/${course.slug}`}
            className="font-medium text-sky-700"
          >
            {course.title}
          </Link>
          <span>/</span>
          <span>{lesson.title}</span>
        </div>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {lesson.title}
        </h1>
        <p className="mt-3 max-w-3xl text-lg text-slate-600">
          {lesson.description}
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Material görnüşi
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              {lesson.contentType}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Bagly kurs
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              {course.title}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Talyp tejribesi
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              Düşnükli, rahat we doly ekran gurluşy
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <LessonMaterial
          contentType={lesson.contentType}
          contentBody={lesson.contentBody}
        />

        <div className="section-card h-fit p-6">
          <SectionHeading
            eyebrow="Okuw maslahaty"
            title="Bu sapagy nädip has netijeli öwrenmeli?"
            description="Täzelenen sapak sahypasy indi diňe material görkezmeýär. Şeýle hem talyp üçin peýdaly ugrukdyrma berýär."
          />
          <div className="mt-6 grid gap-4">
            {[
              {
                icon:
                  lesson.contentType === "video" ? (
                    <PlayCircle className="h-5 w-5" />
                  ) : lesson.contentType === "file" ? (
                    <FileText className="h-5 w-5" />
                  ) : (
                    <BookOpen className="h-5 w-5" />
                  ),
                title: "Materialy doly gözden geçiriň",
                text: "Sapak mazmuny haýsy görnüşde bolsa-da, esasy düşünjeleri bellik etmek we soňraky sapaga taýýarlyk görmek maslahat berilýär.",
              },
              {
                icon: <BookOpen className="h-5 w-5" />,
                title: "Kursa dolanyp bar",
                text: "Bu sapak bilen bagly beýleki materiallary kurs sahypasyndan bir yzygiderde dowam edip bilersiňiz.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                  {item.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StaffShowcase
        limit={3}
        title="Sapaklar boýunça goldaw berýän işgärler"
        description="Talyp materialy okap durka hem degişli mentor we goldaw işgärlerini görmek portal tejribesini has doly edýär."
      />
    </div>
  );
}
