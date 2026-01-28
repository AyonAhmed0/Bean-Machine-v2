import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16">
        <header className="flex flex-col gap-6">
          <div className="inline-flex items-center gap-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
              ☕
            </span>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-amber-200/70">
                Bean Machine — GTA V RP
              </p>
              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Staff & Sales Panel
              </h1>
            </div>
          </div>
          <p className="max-w-2xl text-lg text-neutral-300">
            Secure Discord-authenticated dashboard for managing shifts, logging sales, and
            generating weekly performance reports. All data is stored exclusively as Discord
            channel log messages.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-sm text-amber-200">
              Discord OAuth2
            </span>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-200">
              Role-gated Access
            </span>
            <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1 text-sm text-sky-200">
              Shift & Sales Logs
            </span>
            <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-1 text-sm text-violet-200">
              Weekly Reports
            </span>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Shift Management",
              body: "Clock in/out, handle breaks, and manage LOA with Discord-backed logs.",
            },
            {
              title: "Sales Logging",
              body: "Record every sale and rebuild history directly from Discord channels.",
            },
            {
              title: "Weekly Reporting",
              body: "Automated Friday reports with staff ranking and performance insights.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg"
            >
              <h3 className="text-xl font-semibold text-white">{card.title}</h3>
              <p className="mt-3 text-sm text-neutral-300">{card.body}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">Ready to get started?</h2>
          <p className="mt-2 text-neutral-300">
            Use Discord to sign in, and the dashboard will automatically validate your role
            in the Bean Machine guild.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="rounded-full bg-amber-500 px-6 py-2 font-semibold text-neutral-900 transition hover:bg-amber-400"
            >
              Open Dashboard
            </Link>
            <Link
              href="/api/auth/signin"
              className="rounded-full border border-white/20 px-6 py-2 font-semibold text-white transition hover:border-white/40"
            >
              Sign in with Discord
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
