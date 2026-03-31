import Link from "next/link";
import { GraduationCap } from "lucide-react";

import { LogoutButton } from "@/components/forms";
import { getCurrentUser } from "@/lib/auth";
import { MobileMenuButton } from "@/components/site-ui";

export async function AppHeader() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-900/10">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <Link href="/" className="text-xl font-bold tracking-tight text-slate-950">
                  Bilim Portal
                </Link>
                <p className="text-sm text-slate-500">
                  Uniwersitet üçin döwrebap bilim tejribesi
                </p>
              </div>
              {user ? (
                <span className="hidden rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 sm:inline-flex">
                  {user.name}
                </span>
              ) : null}
            </div>
            <MobileMenuButton user={user} />
          </div>

          <nav className="hidden flex-wrap items-center gap-2 sm:gap-3 md:flex lg:justify-end">
            <Link
              href="/"
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Baş sahypa
            </Link>
            <Link
              href="/courses"
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Kurslar
            </Link>
            <Link
              href="/departments"
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Bölümler
            </Link>

            {user ? (
              <>
                <Link
                  href="/profile"
                  className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  Profil
                </Link>
                <LogoutButton />
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  Gir
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-500"
                >
                  Hasaba dur
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
