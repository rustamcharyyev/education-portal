import { AdminPanel } from "@/components/forms";
import { SectionHeading } from "@/components/site-ui";
import { requireAdmin } from "@/lib/auth";
import { getAdminCourses } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requireAdmin();
  const courses = await getAdminCourses();
  const lessonCount = courses.reduce((sum, course) => sum + course.lessons.length, 0);

  return (
    <div className="space-y-8">
      <section className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <SectionHeading
          eyebrow="Admin panel"
          title="Kurslary, sapaklary we portaly dolandyryň"
          description="Bu panel indi talyp interfeýsinden aýratyn işleýär. Admin üçin aýratyn dashboard, aýratyn ugur görkeziji bloklar we dolandyryşa gönükdirilen has tertipli gurluş döredildi."
        />
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
            Jemi kurs
          </p>
          <p className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
            {courses.length}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Dolandyrylýan ähli kurslar.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
            Jemi sapak
          </p>
          <p className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
            {lessonCount}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Ähli kurslaryň sapak sany.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
            Çalt hereket
          </p>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
            Create & edit
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Döretmek, täzelenmek we pozmak bir panelde.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
            Interfeýs
          </p>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
            Light dashboard
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Admin üçin aýratyn ýeňil tema.
          </p>
        </div>
      </div>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <SectionHeading
            eyebrow="Dolandyryş logikasy"
            title="Admin bilen ulanyjy tejribesi indi bölünen"
            description="Admin bu panelden kurs döredýär, sapak goşýar we maglumatlary täzelýär. Talyp bolsa diňe frontend portalyny görýär. Şeýlelikde iki rol üçin hem interfeýs has düşnükli boldy."
          />
        </div>
        <div className="grid gap-4">
          {[
            "Kurs döretmek we sapak goşmak üçin çalt formalar",
            "Her kurs üçin aýratyn redaktirleme bloklary",
            "Portal gurluşyna laýyk aýratyn admin görnüşi",
          ].map((item) => (
            <div
              key={item}
              className="rounded-3xl border border-slate-200 bg-white px-5 py-4 text-sm leading-7 text-slate-600 shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <AdminPanel courses={courses} />
    </div>
  );
}
