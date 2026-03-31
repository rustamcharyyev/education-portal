import Link from "next/link";
import { notFound } from "next/navigation";

import {
  DepartmentDetails,
  SectionHeading,
  StaffShowcase,
  SupportGrid,
} from "@/components/site-ui";
import { departments, getDepartmentBySlug, universityStaff } from "@/lib/site-content";

export function generateStaticParams() {
  return departments.map((department) => ({ slug: department.slug }));
}

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const department = getDepartmentBySlug(slug);

  if (!department) {
    notFound();
  }

  const matchingStaff = universityStaff.filter(
    (member) => member.departmentSlug === department.slug
  );

  return (
    <div className="container-page space-y-10">
      <section className="section-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <Link href="/departments" className="font-medium text-sky-700">
            Bölümler
          </Link>
          <span>/</span>
          <span>{department.name}</span>
        </div>
        <div className="mt-5">
          <SectionHeading
            eyebrow={department.shortName}
            title={department.name}
            description={department.overview}
          />
        </div>
      </section>

      <DepartmentDetails department={department} />

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="section-card p-6 sm:p-8">
          <SectionHeading
            eyebrow="Bölüm durmuşy"
            title="Bu bölüm bilen bagly işgärler"
            description="Her bölüm sahypasynda degişli fakultet agzalaryny we goldaw işgärlerini görkezmek portal tejribesini has real edýär."
          />
        </div>
        <SupportGrid />
      </section>

      <StaffShowcase
        limit={matchingStaff.length || 3}
        items={matchingStaff.length > 0 ? matchingStaff : undefined}
        title={`${department.name} topary`}
        description="Bu bölüm bilen bagly öňe çykýan işgärler talyplara ýol görkezýär we okuw tejribesini baýlaşdyrýar."
      />
    </div>
  );
}
