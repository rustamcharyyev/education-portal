import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  CourseCard,
  DepartmentShowcase,
  EmptyState,
  FeatureList,
  SectionHeading,
  StaffShowcase,
  StatGrid,
  SupportGrid,
} from "@/components/site-ui";
import { ImmersiveHero } from "@/components/immersive-hero";
import { ScrollReveal } from "@/components/scroll-reveal";
import { getCurrentUser } from "@/lib/auth";
import { getFeaturedCourses } from "@/lib/data";
import { studentBenefits } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getCurrentUser();

  let featuredCourses: Awaited<ReturnType<typeof getFeaturedCourses>> = [];
  let setupError = "";

  try {
    featuredCourses = await getFeaturedCourses(3);
  } catch (error) {
    setupError =
      error instanceof Error
        ? error.message
        : "Database bilen birleşmek başartmady.";
  }

  return (
    <div className="container-page space-y-12">
      <ImmersiveHero user={Boolean(user)} />

      <ScrollReveal>
        <StatGrid />
      </ScrollReveal>

      {setupError ? (
        <ScrollReveal>
          <section data-reveal className="section-card motion-card p-6 sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-slate-950">
                  Gurnama maglumatlary
                </h2>
                <p className="max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                  Portal interfeýsi taýyn, ýöne maglumat bazasy heniz birikdirilmedi:
                  {` ${setupError}`}
                </p>
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  `.env.local` sazlap, `database/schema.sql` import edip, soň
                  `npm run db:seed` işlediň.
                </p>
              </div>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-sky-600"
              >
                Interfeýsi synap gör
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </ScrollReveal>
      ) : null}

      <ScrollReveal>
        <section className="space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <SectionHeading
              eyebrow="Meşhur programmalarymyz"
              title="Talyplaryň iň köp saýlaýan kurslary"
              description="Portalda görkezilen kurs kartlary indi has baý maglumat berýär: dereje, sapak sany, ýazylanlaryň sany we degişli sahypa üçin çalt geçiş."
            />
            <Link
              data-reveal
              href="/courses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700"
            >
              Ähli kurslary gör
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {featuredCourses.length === 0 ? (
            <EmptyState
              title="Kurslar ýakynda şu ýerde peýda bolar"
              description="Häzirki wagtda görkezilýän meşhur kurs ýok, ýöne portal dizaýny taýyn. Täze kurslar goşulanda talyplar olary owadan kartlar bilen görerler."
              href="/courses"
              actionLabel="Kataloga geç"
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} ctaLabel="Jikme-jik" />
              ))}
            </div>
          )}
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <StaffShowcase />
      </ScrollReveal>

      <ScrollReveal>
        <DepartmentShowcase />
      </ScrollReveal>

      <ScrollReveal>
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div data-reveal className="section-card motion-card p-6 sm:p-8">
            <SectionHeading
              eyebrow="Näme üçin has amatly?"
              title="Portal indi has doly we ulanyjy-dosty"
              description="Boş görünýän ýerler peýdaly kontent bilen dolduryldy we her esasy sahypa ulanyjynyň indiki ädimini görkezýär."
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {studentBenefits.map((benefit) => (
                <article
                  key={benefit.title}
                  data-reveal
                  className="motion-card rounded-3xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-lg font-semibold text-slate-950">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div data-reveal className="section-card motion-card p-6 sm:p-8">
            <SectionHeading
              eyebrow="Talyp goldawy"
              title="Her ädimde ýol görkeziji bar"
              description="Girişden başlap kurs saýlawyna çenli ulanyjy özüni ýitiren ýaly duýmaly däl."
            />
            <div className="mt-6">
              <FeatureList
                items={[
                  "Baş sahypada fakultet, mentorlar we goldaw hyzmatlary görünýär.",
                  "Kurs sahypalarynda has gowy gurluş, düşnükli düwmeler we boş ýagdaýlar bar.",
                  "Profil we auth ekranlarynda ulanyjy üçin peýdaly maglumatlar goşuldy.",
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
          <div data-reveal className="section-card motion-card p-6 sm:p-8">
            <SectionHeading
              eyebrow="Akademik hyzmatlar"
              title="Sorag ýüze çykanda kim kömek eder?"
              description="Frontend ulanyjylar üçin portalda diňe düwmeler däl, eýsem arka tarapda duran işgärler hem görkezilýär."
            />
          </div>
          <SupportGrid />
        </section>
      </ScrollReveal>
    </div>
  );
}
