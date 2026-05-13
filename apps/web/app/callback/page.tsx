// app/callback/page.tsx

export default function CallbackPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.2),_transparent_35%)]" />

      <div className="absolute h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute right-10 top-20 h-48 w-48 rounded-full bg-purple-500/20 blur-3xl" />

      <section className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-xl">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 shadow-inner">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/30 border-t-white" />
        </div>

        <p className="mb-2 text-sm font-medium uppercase tracking-[0.35em] text-blue-200">
          One moment
        </p>

        <h1 className="text-2xl font-semibold tracking-tight">
          Processing your request
        </h1>
      </section>
    </main>
  );
}
