export default function Loading({ label = "Loading" }) {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-night to-midnight">
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div
          className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-3xl border border-plum bg-midnight/80 shadow-2xl shadow-coral/10"
          role="status"
          aria-live="polite"
          aria-busy="true"
          aria-label={label}
        >
          <div className="absolute h-[9.5em] w-[9.5em] rounded-full border border-plum" />
          <div className="absolute h-[6.75em] w-[6.75em] rounded-full border border-dashed border-coral/40" />

          <span className="absolute left-4 top-4 h-1.5 w-1.5 rounded-full bg-amber" />
          <span className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-coral" />
          <span className="absolute bottom-4 left-4 h-1.5 w-1.5 rounded-full bg-coral" />
          <span className="absolute bottom-4 right-4 h-1.5 w-1.5 rounded-full bg-amber" />

          <div className="absolute h-28 w-px bg-plum/60" />
          <div className="absolute h-px w-28 bg-plum/60" />

          <div
            className="absolute h-[9.5em] w-[9.5em] motion-safe:animate-spin"
            style={{ animationDuration: "2.8s" }}
            aria-hidden="true"
          >
            <div className="absolute left-1/2 top-1 h-10 w-5 -translate-x-1/2 rounded-full border border-amber/60 bg-night">
              <div className="mx-auto mt-3 h-4 w-px bg-amber" />
            </div>
          </div>

          <div
            className="absolute h-[6.75em] w-[6.75em] rotate-45"
            aria-hidden="true"
          >
            <div
              className="relative h-full w-full motion-safe:animate-spin"
              style={{
                animationDuration: "4.25s",
                animationDirection: "reverse",
              }}
            >
              <span className="absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-coral" />
              <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-amber" />
            </div>
          </div>

          <div className="relative flex h-[4.5em] w-[4.5em] items-center justify-center rounded-full border border-plum bg-night shadow-inner">
            <div className="absolute h-px w-10 bg-plum" />
            <div className="absolute h-10 w-px bg-plum" />
            <div className="h-5 w-5 rounded-full bg-coral shadow-lg shadow-coral/40" />
            <div className="absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full bg-amber" />
          </div>

          <div className="absolute bottom-4 text-xs font-medium uppercase tracking-widest text-white/70">
            {label}
          </div>
          <span className="sr-only">{label}...</span>
        </div>
      </main>
    </div>
  );
}
