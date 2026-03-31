import { ArrowRight } from "lucide-react";
import Link from "next/link";

import {
  DepartmentCard,
  SectionHeading,
  StaffShowcase,
  SupportGrid,
} from "@/components/site-ui";
import { departments } from "@/lib/site-content";

export default function DepartmentsPage() {
  return (
    <div className="container-page space-y-10">
      <section className="section-card p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SectionHeading
            eyebrow="Uniwersitet gurluşy"
            title="Bölümler, merkezler we hyzmat ugurlary"
            description="Bu sahypa arkaly ulanyjy kurslaryň arkasynda duran akademik gurluşy hem görýär. Şeýlelikde portal has real, has baý we has ynam dörediji bolýar."
          />
          <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm leading-7 text-slate-600">
              Her bölüm aýratyn maksat, ýolbaşçy, programlar we talyp üçin
              peýdaly mümkinçilikler bilen görkezilýär.
            </p>
            <Link
              href="/courses"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-700"
            >
              Kurslara geç
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {departments.map((department) => (
          <DepartmentCard key={department.slug} department={department} />
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="section-card p-6 sm:p-8">
          <SectionHeading
            eyebrow="Talyp üçin peýdasy"
            title="Bölümler sahypasy näme üçin möhüm?"
            description="Frontend ulanyjy indi diňe kurs kartlaryny däl, eýsem fakultet we hyzmat gurluşyny hem görýär. Bu bolsa portalyň boş görünmegini aýyrýar we ulanyja ynam berýär."
          />
        </div>
        <SupportGrid />
      </section>

      <StaffShowcase
        limit={6}
        title="Bölümlerde işleýän esasy işgärler"
        description="Bölümler sahypasy fakultet agzalaryny we goldaw toparyny ýüzli-portretli görnüşde görkezýär."
      />
    </div>
  );
}
