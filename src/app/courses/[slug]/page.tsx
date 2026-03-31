import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BookOpen, Users } from 'lucide-react';

import { EnrollButton } from '@/components/forms';
import {
  EmptyState,
  SectionHeading,
  StaffShowcase,
} from '@/components/site-ui';
import { getCurrentUser } from '@/lib/auth';
import { getCourseBySlug } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getCurrentUser();
  const course = await getCourseBySlug(slug, user?.id);

  if (!course) {
    notFound();
  }

  return (
    <div className="container-page space-y-10">
      <section className="section-card overflow-hidden p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span className="rounded-full bg-slate-100 px-3 py-1.5">
                {course.category}
              </span>
              <span className="rounded-full bg-sky-50 px-3 py-1.5 text-sky-700">
                {course.level}
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {course.title}
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              {course.description}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                {
                  label: 'Tejribe görnüşi',
                  value: 'Praktiki, düşnükli we talyp merkezli',
                },
                {
                  label: 'Ugrukdyrma',
                  value: 'Mentorlar we fakultet goldawy bilen',
                },
                {
                  label: 'Ösüş maksady',
                  value: 'Okuw we karýera üçin peýdaly başarnyklar',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="grid gap-4 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Sapak sany</span>
                <strong>{course.lessonCount}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Ýazylanlar</span>
                <strong>{course.enrollmentCount}</strong>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-white p-4 text-sm leading-7 text-slate-600">
              Bu kurs sahypasy täzelenip, talyp üçin gerekli maglumatlary
              ilkinji ekranda görkezýär: ýazylmak, sapak sany, goldaw we öwreniş
              akymy.
            </div>

            <div className="mt-6">
              {!user ? (
                <div className="space-y-3">
                  <p className="text-sm text-slate-600">
                    Kursa ýazylmak üçin ulgama giriň.
                  </p>
                  <Link
                    href="/login"
                    className="inline-flex rounded-2xl bg-sky-600 px-5 py-3 font-semibold text-white transition hover:bg-sky-500"
                  >
                    Giriş et
                  </Link>
                </div>
              ) : course.isEnrolled ? (
                <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                  Siz eýýäm bu kursa ýazylansyňyz.
                </div>
              ) : (
                <EnrollButton courseId={course.id} />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-card p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Okuw akymy"
            title="Sapaklaryň sanawy"
            description="Her sapak indi has aýdyň görkezilýär, şonuň üçin ulanyjy nireden başlamalydygyny we nädip dowam etmelidigini ýeňil görýär."
          />
          <span className="text-sm font-medium text-slate-500">
            {course.lessons.length} sapak
          </span>
        </div>

        {course.lessons.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              title="Bu kurs üçin sapaklar ýakynda goşular"
              description="Kurs gurluşy taýyn, ýöne materiallar heniz girizilmedik. Ulanyjylar boş sanaw däl, düşnükli ýagdaý habary görer."
            />
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {course.lessons.map((lesson) => (
              <article
                key={lesson.id}
                className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 md:flex-row md:items-center md:justify-between"
              >
                <div className="max-w-3xl">
                  <p className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                    <span className="rounded-full bg-slate-100 px-3 py-1">
                      {lesson.sortOrder}. sapak
                    </span>
                    <span className="rounded-full bg-sky-50 px-3 py-1 text-sky-700">
                      {lesson.contentType}
                    </span>
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-900">
                    {lesson.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {lesson.description}
                  </p>
                </div>
                <Link
                  href={`/lessons/${lesson.id}`}
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-white transition hover:bg-sky-600"
                >
                  Sapagy aç
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="section-card p-6 sm:p-8">
          <SectionHeading
            eyebrow="Okuw tejribesi"
            title="Bu kursda sizi näme garaşýar?"
            description="Portal sahypasy indi ulanyja diňe maglumat bermän, eýsem öwreniş ritmini we ugurlaşdyrmany hem güýçlendirýär."
          />
          <div className="mt-6 grid gap-4">
            {[
              {
                icon: <BookOpen className="h-5 w-5" />,
                title: 'Sapaklara çalt geçiş',
                text: 'Her sapak aýratyn kart arkaly görkezilýär we açmak üçin düwme öňde durýar.',
              },
              {
                icon: <Users className="h-5 w-5" />,
                title: 'Mentor goldawy',
                text: 'Kurs saýlawy ýa-da düşünmedik temalar üçin uniwersitet işgärleriniň goldaw bloklary sahypada görünýär.',
              },
            ].map((item) => (
              <article
                key={item.title}
                className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <StaffShowcase
          limit={3}
          title="Bu ugur boýunça ýol görkezýän işgärler"
          description="Kurs saýlap oturan talyp üçin degişli uniwersitet işgärlerini görkezmek portal tejribesini has ynamly edýär."
        />
      </section>
    </div>
  );
}
