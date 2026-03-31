import Link from "next/link";
import { GraduationCap } from "lucide-react";

import { AdminNav } from "@/components/admin-nav";
import { LogoutButton } from "@/components/forms";
import { requireAdmin } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const admin = await requireAdmin();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-slate-200 bg-white lg:border-r lg:border-b-0">
          <div className="flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-lg font-semibold tracking-tight text-slate-950">
                  Admin Panel
                </p>
                <p className="text-sm text-slate-500">Bilim Portal dolandyryşy</p>
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-sky-700">
                Admin hasaby
              </p>
              <p className="mt-3 text-lg font-semibold text-slate-950">{admin.name}</p>
              <p className="mt-1 text-sm text-slate-500">{admin.email}</p>
            </div>

            <AdminNav />

            <div className="mt-auto pt-8">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm leading-7 text-slate-600">
                  Bu ýer diňe admin üçin. Talyp interfeýsi bilen dolandyryş paneli
                  indi aýratyn gurluşda işleýär.
                </p>
                <div className="mt-4">
                  <LogoutButton />
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="bg-linear-to-b from-slate-50 via-white to-slate-100">
          <header className="border-b border-slate-200 bg-white/80 px-5 py-5 backdrop-blur sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-sky-700">
                  Dolandyryş merkezi
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
                  Admin dashboard
                </h1>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                Kurslar, sapaklar we portal gurluşy aýratyn admin interfeýsinde
                dolandyrylýar.
              </div>
            </div>
          </header>

          <main className="px-5 py-6 sm:px-8 sm:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
