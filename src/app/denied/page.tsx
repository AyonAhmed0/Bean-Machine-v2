import Link from "next/link";

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-24 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-red-400/80">
          Access Denied
        </p>
        <h1 className="text-4xl font-semibold">You do not have access to this panel.</h1>
        <p className="text-neutral-300">
          Your Discord account must be a member of the Bean Machine guild and hold the
          required role to view staff and sales data.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-white/10 px-6 py-2 font-semibold text-white hover:bg-white/20"
          >
            Return Home
          </Link>
          <Link
            href="/api/auth/signin"
            className="rounded-full bg-amber-400 px-6 py-2 font-semibold text-neutral-900 hover:bg-amber-300"
          >
            Sign in with Discord
          </Link>
        </div>
      </div>
    </div>
  );
}
