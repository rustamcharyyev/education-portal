import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page">
      <section className="section-card overflow-hidden p-8 sm:p-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-4xl bg-sky-100 text-sky-700">
            <SearchX className="h-9 w-9" />
          </div>
          <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            404
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Gözleýän sahypaňyz tapylmady
          </h1>
          <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">
            Bu portal indi has baý we ulanyjy-dosty görnüşde täzelendi, ýöne
            gözleýän sahypaňyz başga ýere geçirilendir ýa-da ýokdur.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-sky-600"
            >
              <ArrowLeft className="h-4 w-4" />
              Baş sahypa gaýt
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
            >
              Kurslary gör
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
