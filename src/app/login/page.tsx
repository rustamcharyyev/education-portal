import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { AuthForm } from "@/components/forms";
import { FeatureList, SectionHeading, SupportGrid } from "@/components/site-ui";
import { getCurrentUser } from "@/lib/auth";

export default async function LoginPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect(user.role === "admin" ? "/admin" : "/profile");
  }

  return (
    <div className="container-page">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_440px]">
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Ulgama giriş"
            title="Okuw portalyna hoş geldiňiz"
            description="Täzelenen giriş sahypasy indi has ýyly we düşnükli. Ulanyjy kurslara ýazylmak, sapak materiallaryny görmek we öz profilini dolandyrmak üçin näme etmelidigini dessine düşünýär."
          />
          <FeatureList
            items={[
              "Kurs katalogy, sapak sahypalary we profil ähli enjamlarda amatly işlemek üçin sazlandy.",
              "Uniwersitet işgärleri we talyp hyzmatlary baradaky maglumatlar portal tejribesini has ynamly edýär.",
              "Boş görünýän ýerleriň ýerine peýdaly görkezmeler we goldaw bloklary ýerleşdirildi.",
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span>Akkauntyňyz ýokmy?</span>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 font-semibold text-sky-700"
            >
              Hasaba duruň
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <SupportGrid />
        </section>

        <AuthForm mode="login" />
      </div>
    </div>
  );
}
