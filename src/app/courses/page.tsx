import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';

import { getCourses } from '@/lib/data';
import {
  CourseCard,
  EmptyState,
  SectionHeading,
  StaffShowcase,
  SupportGrid,
} from '@/components/site-ui';

export const dynamic = 'force-dynamic';

type SearchParams = Promise<{
  q?: string;
  level?: string;
}>;

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams.q?.trim() ?? '';
  const level = resolvedSearchParams.level?.trim() ?? '';
  const courses = await getCourses({
    search: query || undefined,
    level: level || undefined,
  });

  return (
    <div className="container-page space-y-10">
      <section className="section-card overflow-hidden p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SectionHeading
            eyebrow="Kurs katalogy"
            title="Özüňize laýyk okuw ugruny rahat saýlaň"
            description="Täzelenen katalog sahypasy indi has baý, has düşnükli we ähli ekranlarda rahat ulanylýar. Gözleg, dereje süzgüji we kartlar talyp tejribesine laýyklaşdyryldy."
          />

          <form className="grid gap-3 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[1.2fr_0.7fr_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                name="q"
                defaultValue={query}
                placeholder="Kurs, kategoriýa ýa-da söz gözläň"
                className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-11 outline-none transition focus:border-sky-500"
              />
            </div>
            <select
              name="level"
              defaultValue={level}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-sky-500"
            >
              <option value="">Hemmesi</option>
              <option value="beginner">Başlangyç</option>
              <option value="intermediate">Orta dereje</option>
              <option value="advanced">Ýokary dereje</option>
            </select>
            <button
              type="submit"
              className="rounded-2xl bg-sky-600 px-5 py-3 font-semibold text-white transition hover:bg-sky-500"
            >
              Gözle
            </button>
          </form>
        </div>
      </section>

      {courses.length === 0 ? (
        <EmptyState
          title="Gözlegiňize laýyk kurs tapylmady"
          description="Süzgüçleri birneme ýeňilleşdiriň ýa-da ähli kurslary täzeden gözden geçiriň. Täze katalog dizaýny ulanyja indiki ädimi görkezmek üçin ýörite baýlaşdyryldy."
          href="/courses"
          actionLabel="Süzgüçleri arassala"
        />
      ) : (
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </section>
      )}

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="section-card p-6 sm:p-8">
          <SectionHeading
            eyebrow="Talyp üçin maslahat"
            title="Kurs saýlamazdan öň nämä seretmeli?"
            description="Kategoriýa, dereje, sapak sany we ýazylanlaryň sany kursyň mazmuny barada çalt maglumat berýär. Şeýle hem fakultet we mentor topary degişli ugur boýunça goldaw berýär."
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold text-white transition hover:bg-sky-600"
            >
              Hasaba dur
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
            >
              Giriş et
            </Link>
          </div>
        </div>
        <SupportGrid />
      </section>

      <StaffShowcase
        limit={3}
        title="Kurs saýlawynda kömek edýän işgärler"
        description="Katalog sahypasy indi diňe gözleg meýdançasy däl. Talyplar degişli fakultet, mentor ýa-da geňeşçi toparyny hem görüp biler."
      />
    </div>
  );
}
