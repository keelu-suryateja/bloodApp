export default function Topbar() {
  return (
    <header className="site-header">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-5 py-5 sm:px-8">
        <div className="brand-mark" aria-hidden="true">B+</div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-200">
            BloodApp
          </p>
          <h1 className="mt-1 text-lg font-semibold tracking-tight sm:text-2xl">
            Give blood. Give hope.
          </h1>
        </div>
        <p className="ml-auto hidden max-w-xs text-right text-sm leading-6 text-white/70 sm:block">
          Every connection can make a life-changing difference.
        </p>
      </div>
    </header>
  );
}