import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowRight,
  BookOpen,
  Clock3,
  GraduationCap,
  Layers3,
  Menu,
  MessageCircleMore,
  School,
  Sparkles,
} from 'lucide-react';
import clsx from 'clsx';

import {
  campusStats,
  departments,
  supportChannels,
  universityStaff,
  type CampusStat,
  type Department,
  type StaffMember,
} from '@/lib/site-content';
import type { CourseSummary, CurrentUser } from '@/lib/types';

function levelLabel(level: CourseSummary['level']) {
  if (level === 'beginner') {
    return 'Başlangyç';
  }

  if (level === 'intermediate') {
    return 'Orta dereje';
  }

  return 'Ýokary dereje';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: 'left' | 'center';
}) {
  return (
    <div
      data-reveal
      className={clsx('space-y-3', align === 'center' && 'text-center')}
    >
      <span className="inline-flex rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-sky-700 shadow-sm">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
        {description}
      </p>
    </div>
  );
}

export function StatGrid({ items = campusStats }: { items?: CampusStat[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <article
          key={item.label}
          data-reveal
          className="section-card motion-card relative overflow-hidden p-6"
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-sky-500 via-cyan-400 to-indigo-500" />
          <p className="text-3xl font-semibold tracking-tight text-slate-950">
            {item.value}
          </p>
          <h3 className="mt-3 text-lg font-semibold text-slate-900">
            {item.label}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
        </article>
      ))}
    </div>
  );
}

export function CourseCard({
  course,
  ctaLabel = 'Kursy aç',
}: {
  course: CourseSummary;
  ctaLabel?: string;
}) {
  return (
    <article data-reveal className="section-card motion-card group overflow-hidden">
      <div className="bg-linear-to-br from-slate-950 via-slate-900 to-sky-900 px-6 py-5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-sky-100">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
            {course.category}
          </span>
          <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1.5">
            {levelLabel(course.level)}
          </span>
        </div>
        <h3 className="mt-5 text-2xl font-semibold tracking-tight">
          {course.title}
        </h3>
      </div>

      <div className="space-y-5 p-6">
        <p className="text-sm leading-7 text-slate-600">{course.description}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Sapaklar
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {course.lessonCount}
            </p>
          </div>
          <div className="rounded-2xl bg-sky-50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-sky-500">
              Ýazylanlar
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {course.enrollmentCount}
            </p>
          </div>
        </div>
        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold text-white transition duration-200 hover:bg-sky-600"
        >
          {ctaLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function EmptyState({
  title,
  description,
  href,
  actionLabel,
}: {
  title: string;
  description: string;
  href?: string;
  actionLabel?: string;
}) {
  return (
    <div data-reveal className="section-card motion-card overflow-hidden p-8 sm:p-10">
      <div className="grid gap-6 lg:grid-cols-[auto_1fr_auto] lg:items-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-sky-100 text-sky-700">
          <Sparkles className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
            {title}
          </h3>
          <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            {description}
          </p>
        </div>
        {href && actionLabel ? (
          <Link
            href={href}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-600 px-5 py-3 font-semibold text-white transition hover:bg-sky-500"
          >
            {actionLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}

export function StaffShowcase({
  title = 'Uniwersitet işgärleri bilen tanşyň',
  description = 'Portal diňe kurs sanawy däl. Bu ýerde fakultet ýolbaşçylary, mentorlar we talyp hyzmatlary topary okuw tejribäňizi doly goldaýar.',
  limit = 6,
  items,
}: {
  title?: string;
  description?: string;
  limit?: number;
  items?: StaffMember[];
}) {
  const staff = (items ?? universityStaff).slice(0, limit);

  return (
    <section className="space-y-6">
      <SectionHeading
        eyebrow="Fakultet we goldaw"
        title={title}
        description={description}
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {staff.map((member) => (
          <article
            key={member.name}
            data-reveal
            className="section-card motion-card flex h-full flex-col gap-4 p-6"
          >
            <div className="flex items-start gap-4">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={92}
                  height={108}
                  className="h-24 w-22 object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-lg font-semibold text-slate-950">
                  {member.name}
                </p>
                <p className="mt-1 text-sm font-medium text-sky-700">
                  {member.role}
                </p>
                <p className="mt-2 text-sm text-slate-500">{member.email}</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <p className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                {member.department}
              </p>
              <p className="rounded-2xl bg-sky-50 px-4 py-3 text-sm text-sky-800">
                {member.office}
              </p>
            </div>
            <p className="text-sm leading-7 text-slate-600">{member.bio}</p>
            <div className="mt-auto rounded-2xl bg-sky-50 px-4 py-3 text-sm text-sky-800">
              <span className="font-semibold text-slate-900">Esasy ugur:</span>{' '}
              {member.focus}
            </div>
            <Link
              href={`/departments/${member.departmentSlug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700"
            >
              Bölümi gör
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function DepartmentCard({ department }: { department: Department }) {
  return (
    <article data-reveal className="section-card motion-card flex h-full flex-col overflow-hidden">
      <div className="bg-linear-to-br from-slate-950 via-slate-900 to-indigo-900 px-6 py-6 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-200">
              {department.shortName}
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">
              {department.name}
            </h3>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-sky-100">
            <School className="h-5 w-5" />
          </div>
        </div>
      </div>
      <div className="flex h-full flex-col gap-5 p-6">
        <p className="text-sm leading-7 text-slate-600">
          {department.overview}
        </p>
        <div className="grid gap-2">
          {department.highlights.slice(0, 2).map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"
            >
              {item}
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-4 text-sm text-slate-500">
          <span>{department.location}</span>
          <Link
            href={`/departments/${department.slug}`}
            className="inline-flex items-center gap-2 font-semibold text-sky-700"
          >
            Giňişleýin
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function DepartmentShowcase({
  title = 'Bölümler we akademik merkezler',
  description = 'Uniwersitet gurluşy indi aýratyn sahypalar bilen görkezilýär. Şeýlelikde frontend ulanyjy diňe kurslary däl, eýsem olaryň arkasynda duran bölüm we merkezleri hem görýär.',
  limit = 3,
}: {
  title?: string;
  description?: string;
  limit?: number;
}) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Akademik gurluş"
          title={title}
          description={description}
        />
        <Link
          href="/departments"
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700"
        >
          Ähli bölümleri gör
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {departments.slice(0, limit).map((department) => (
          <DepartmentCard
            key={department.slug}
            department={department}
          />
        ))}
      </div>
    </section>
  );
}

export function SupportGrid() {
  return (
    <div className="grid gap-4">
      {supportChannels.map((channel) => {
        const icon =
          channel.icon === 'graduation' ? (
            <GraduationCap className="h-5 w-5" />
          ) : channel.icon === 'clock' ? (
            <Clock3 className="h-5 w-5" />
          ) : (
            <MessageCircleMore className="h-5 w-5" />
          );

        return (
          <article
            key={channel.title}
            data-reveal
            className="section-card motion-card flex items-start gap-4 p-5"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              {icon}
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-slate-950">
                {channel.title}
              </h3>
              <p className="text-sm leading-6 text-slate-600">
                {channel.description}
              </p>
              <p className="text-sm font-medium text-sky-700">
                {channel.contact}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function FeatureList({ items }: { items: string[] }) {
  return (
    <div className="grid gap-3">
      {items.map((item) => (
        <div
          key={item}
          data-reveal
          className="motion-card flex items-start gap-3 rounded-2xl border border-sky-100 bg-white/70 px-4 py-3"
        >
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-700">
            <BookOpen className="h-4 w-4" />
          </div>
          <p className="text-sm leading-6 text-slate-700">{item}</p>
        </div>
      ))}
    </div>
  );
}

export function HeroActions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-3">{children}</div>;
}

export function MobileMenuButton({ user }: { user: CurrentUser | null }) {
  return (
    <details className="relative md:hidden">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm">
        <Menu className="h-4 w-4" />
        Menü
      </summary>
      <div className="absolute right-0 z-50 mt-3 w-[min(20rem,calc(100vw-2rem))] rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/10">
        <div className="mb-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Uniwersitet, kurslar we goldaw bölümlerine çalt geçiş.
        </div>
        <div className="grid gap-2">
          <Link
            href="/"
            className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Baş sahypa
          </Link>
          <Link
            href="/courses"
            className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Kurslar
          </Link>
          <Link
            href="/departments"
            className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Bölümler
          </Link>
          {user ? (
            <>
              <Link
                href="/profile"
                className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Profil
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Gir
              </Link>
              <Link
                href="/register"
                className="rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white hover:bg-sky-500"
              >
                Hasaba dur
              </Link>
            </>
          )}
        </div>
      </div>
    </details>
  );
}

export function DepartmentDetails({ department }: { department: Department }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="section-card p-6 sm:p-8">
        <SectionHeading
          eyebrow={department.shortName}
          title={department.name}
          description={department.description}
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Bölüm ýolbaşçysy
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-950">
              {department.lead}
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Ýerleşýän ýeri
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-950">
              {department.location}
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Habarlaşmak
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-950">
              {department.contact}
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Esasy ugurlar
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-950">
              {department.programs.length}
            </p>
          </div>
        </div>
      </div>

      <div className="section-card p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
            <Layers3 className="h-5 w-5" />
          </div>
          <h3 className="text-2xl font-semibold text-slate-950">
            Program we aýratynlyklar
          </h3>
        </div>
        <div className="mt-6 grid gap-4">
          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Programlar
            </p>
            <div className="mt-3 grid gap-2">
              {department.programs.map((program) => (
                <div
                  key={program}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
                >
                  {program}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-sky-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">
              Bölümiň tapawutly taraplary
            </p>
            <div className="mt-3 grid gap-2">
              {department.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm text-slate-700"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/80 backdrop-blur">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-slate-950">Bilim Portal</p>
              <p className="text-sm text-slate-500">
                Talyp merkezli uniwersitet tejribesi
              </p>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600">
            Responsive, düşnükli we peýdaly portal arkaly kurslary tapyň,
            sapaklary dowam ediň, bölümleri öwreniň we uniwersitet işgärleri
            bilen bir platformada işleşiň.
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Çalt baglanyşyklar
          </p>
          <div className="grid gap-2 text-sm text-slate-600">
            <Link href="/">Baş sahypa</Link>
            <Link href="/courses">Kurs katalogy</Link>
            <Link href="/departments">Bölümler</Link>
            <Link href="/login">Giriş</Link>
            <Link href="/register">Hasaba durmak</Link>
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Goldaw
          </p>
          <div className="grid gap-2 text-sm text-slate-600">
            <p>consult@bilimportal.edu.tm</p>
            <p>+993 12 00-11-22</p>
            <p>Du-Si 08:00 - 20:00</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
