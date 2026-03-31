import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { AuthForm } from "@/components/forms";
import { FeatureList, SectionHeading, SupportGrid } from "@/components/site-ui";
import { getCurrentUser } from "@/lib/auth";

export default async function RegisterPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect(user.role === "admin" ? "/admin" : "/profile");
  }

  return (
    <div className="container-page">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_440px]">
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Täze akkaunt"
            title="Bilim portalyna birnäçe ädimde goşulyň"
            description="Täzelenen hasaba alyş sahypasy täze talyplara portalyň näme üçin peýdalydygyny görkezýär: fakultet bilen tanşyk, owadan interfeýs we ähli enjamlarda rahat ulanyş."
          />
          <FeatureList
            items={[
              "Hasaba durup, kurslary gözläň we özüňize laýyk okuw ugurlaryny tapyň.",
              "Responsive sahypalar telefonda-da, planşetde-de, uly ekranda-da amatly tejribe berýär.",
              "Uniwersitet işgärleri, mentorlar we goldaw hyzmatlary portalda görünýän görnüşde ýerleşdirildi.",
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span>Öň akkauntyňyz barmy?</span>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 font-semibold text-sky-700"
            >
              Giriş ediň
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <SupportGrid />
        </section>

        <AuthForm mode="register" />
      </div>
    </div>
  );
}
