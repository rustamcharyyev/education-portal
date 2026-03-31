import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  CourseCard,
  EmptyState,
  SectionHeading,
  StaffShowcase,
  SupportGrid,
} from "@/components/site-ui";
import { requireUser } from "@/lib/auth";
import { getProfileCourses } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser();
  const courses = await getProfileCourses(user.id);

  return (
    <div className="container-page space-y-10">
      <section className="section-card p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
              Ulanyjy profil
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {user.name}
            </h1>
            <p className="mt-2 text-lg text-slate-600">{user.email}</p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Profil sahypasy indi diňe maglumat görkezýän ýer däl. Bu ýerde
              ýazylan kurslaryňyz, ösüşiňiz we indiki ädimleriňiz has düşnükli
              görnüşde ýerleşdirildi.
            </p>
          </div>
          <div className="grid gap-3 rounded-3xl bg-slate-50 p-6 text-sm text-slate-600">
            <div className="flex items-center justify-between gap-8">
              <span>Roly</span>
              <strong className="uppercase text-slate-900">{user.role}</strong>
            </div>
            <div className="flex items-center justify-between gap-8">
              <span>Ýazylan kurslar</span>
              <strong className="text-slate-900">{courses.length}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section-card p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Okuw paneli"
            title="Meniň kurslarym"
            description="Ýazylan kurslaryňyz şu ýerde jemlenýär. Her kartdan göni kurs sahypasyna geçip, sapaklary dowam etdirip bilersiňiz."
          />
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700"
          >
            Täze kurs gözle
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {courses.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              title="Siz heniz hiç bir kursa ýazylmadyňyz"
              description="Täzelenen profil sahypasy indi boş tekst bilen çäklenmeýär. Ulanyja täze kurs tapmak we ilkinji ädimi etmek üçin düşnükli ugur görkezilýär."
              href="/courses"
              actionLabel="Kurslary gözle"
            />
          </div>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {courses.map((course) => (
              <div key={course.id} className="space-y-3">
                <CourseCard course={course} ctaLabel="Dowam et" />
                <p className="px-2 text-sm text-slate-500">
                  Ýazylyş senesi: {new Date(course.enrolledAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="section-card p-6 sm:p-8">
          <SectionHeading
            eyebrow="Talyp goldawy"
            title="Okuwyňyzy dowam etdirmek has ýeňil"
            description="Profil sahypasy indi diňe sanlar däl. Goldaw, maslahat we täze mümkinçilikler baradaky maglumatlar hem elýeterli."
          />
        </div>
        <SupportGrid />
      </section>

      <StaffShowcase
        limit={3}
        title="Siziň ösüşiňizi goldaýan işgärler"
        description="Talyp tejribesini has doly görkezmek üçin profil sahypasynda hem fakultet we talyp hyzmatlary topary görkezilýär."
      />
    </div>
  );
}
