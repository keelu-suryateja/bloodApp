import prisma from "@/db";
import Link from "next/link";
export const dynamic = "force-dynamic";
import Homebutton from "./components/homebutton";

export default async function Home() {
  const donorcount = await prisma.user.count();

  const activecount = await prisma.user.count({
    where: { isactive: true },
  });

  const donationcount = await prisma.post.count({
    where: { issolved: true },
  });

  const averageresponse = await prisma.interaction.count({
    where: { 
      status: "pending" ,
      
     },
  });

  const finalavg =
    donationcount > 0
      ? (averageresponse / donationcount).toFixed(2)
      : 0;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7f7fa]">
      <header className="home-hero site-header">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="BloodApp home">
            <span className="brand-mark" aria-hidden="true">B+</span>
            <span>
              <span className="block text-sm font-bold tracking-[0.16em]">BLOODAPP</span>
              <span className="mt-0.5 block text-xs text-white/55">Community care</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/signin" className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white sm:inline-flex">
              Sign in
            </Link>
            <Homebutton />
          </div>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 md:grid-cols-[1.1fr_0.9fr] md:gap-8 md:pb-24 md:pt-14">
          <div className="relative z-10 max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-rose-100">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-300" aria-hidden="true" />
              A community built on generosity
            </p>
            <h1 className="mt-7 max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              A little of you.
              <span className="home-hero-accent mt-2 block font-serif font-normal italic tracking-[-0.045em]">
                A lifetime for someone.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              BloodApp brings donors and people in need closer together—with thoughtful connections that turn generosity into hope.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Homebutton />
              <a href="#impact" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-white/75 transition hover:text-white">
                Explore our impact <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#242334] bg-rose-100 text-[10px] font-bold text-rose-800">A+</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#242334] bg-orange-100 text-[10px] font-bold text-orange-800">O−</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#242334] bg-violet-100 text-[10px] font-bold text-violet-800">B+</span>
              </div>
              <p className="text-xs leading-5 text-white/55">
                Every donor brings us closer<br />to a more connected community.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md md:ml-auto">
            <div className="home-orbit absolute inset-0 m-auto aspect-square w-[94%] rounded-full border border-white/10" aria-hidden="true" />
            <div className="home-orbit home-orbit-inner absolute inset-0 m-auto aspect-square w-[72%] rounded-full border border-white/10" aria-hidden="true" />
            <div className="home-donor-card relative mx-auto max-w-[21rem] rounded-[1.75rem] border border-white/15 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/55">The gift of giving</p>
                  <p className="mt-2 text-lg font-semibold text-white">One generous act</p>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-400/15 text-rose-200" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path d="M12 21s-7.5-4.35-7.5-10.2A4.3 4.3 0 0 1 12 8.15a4.3 4.3 0 0 1 7.5 2.65C19.5 16.65 12 21 12 21Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
              <div className="my-8 flex items-center justify-center">
                <div className="home-drop-wrap grid h-44 w-44 place-items-center rounded-full border border-rose-100/20 bg-rose-300/[0.06]">
                  <svg viewBox="0 0 120 140" fill="none" className="h-32 w-28 drop-shadow-xl" role="img" aria-label="A red drop symbolizing a blood donation">
                    <path d="M60 7C48 27 20 60 20 86a40 40 0 0 0 80 0C100 60 72 27 60 7Z" fill="url(#drop-fill)" />
                    <path d="M43 91c1.5 9 8.5 15 18 16" stroke="white" strokeOpacity=".65" strokeWidth="5" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="drop-fill" x1="30" y1="23" x2="95" y2="122" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#F58BA1" />
                        <stop offset="1" stopColor="#B92B4B" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <div>
                  <p className="text-xs text-white/50">A difference that lasts</p>
                  <p className="mt-1 text-sm font-semibold text-white">Hope, shared locally</p>
                </div>
                <span className="text-2xl text-rose-200" aria-hidden="true">✳</span>
              </div>
            </div>
            <p className="mt-5 text-center text-xs tracking-wide text-white/45">A generous community can change everything.</p>
          </div>
        </div>
      </header>

      <main>
        <section id="impact" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-14 sm:px-8 sm:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="auth-eyebrow">Our community</p>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Small acts. Lasting impact.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-500 sm:text-right">
              A growing network of people ready to show up for one another.
            </p>
          </div>
          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm sm:grid-cols-2 lg:grid-cols-4">
            <article className="border-b border-slate-100 p-6 sm:border-r lg:border-b-0">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Registered donors</p>
              <p className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">{donorcount}</p>
              <p className="mt-2 text-sm text-slate-500">People in our network</p>
            </article>
            <article className="border-b border-slate-100 p-6 lg:border-r lg:border-b-0">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Available now</p>
              <p className="mt-3 text-4xl font-semibold tracking-tight text-emerald-700">{activecount}</p>
              <p className="mt-2 text-sm text-slate-500">Ready to respond</p>
            </article>
            <article className="border-b border-slate-100 p-6 sm:border-r sm:border-b-0">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Completed donations</p>
              <p className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">{donationcount}</p>
              <p className="mt-2 text-sm text-slate-500">Real connections made</p>
            </article>
            <article className="p-6">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Interactions per donation</p>
              <p className="mt-3 text-4xl font-semibold tracking-tight text-rose-700">{finalavg}</p>
              <p className="mt-2 text-sm text-slate-500">Compared with completed donations</p>
            </article>
          </div>
        </section>

        <section className="border-y border-slate-200/80 bg-[#f1f0ee]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[0.85fr_1.15fr] md:items-center md:py-20">
            <div>
              <p className="auth-eyebrow">Why BloodApp</p>
              <h2 className="max-w-md font-serif text-4xl leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Care is most powerful when it comes together.
              </h2>
            </div>
            <div className="border-l-2 border-rose-300 pl-6 sm:pl-8">
              <p className="text-lg leading-8 text-slate-700">
                Finding the right donor can feel overwhelming. BloodApp exists to make that first connection simpler—bringing willing donors and people seeking help into one caring community.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-500">
                Because behind every request is a person, a family, and a reason to hope.
              </p>
              <Link href="/signup" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-rose-800 transition hover:text-rose-950">
                Become part of the community <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <p className="auth-eyebrow">A simple way to help</p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Three steps to a meaningful connection.</h2>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {[
              { number: "01", title: "Join the community", description: "Create a profile with your blood type and location." },
              { number: "02", title: "Find a connection", description: "Share a request or see opportunities to support someone." },
              { number: "03", title: "Make an impact", description: "Connect directly and help turn a difficult moment around." },
            ].map((step) => (
              <article key={step.number} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                <p className="font-serif text-3xl italic text-rose-700">{step.number}</p>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{step.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl bg-slate-900 px-6 py-8 text-center text-white sm:flex-row sm:px-9 sm:text-left">
            <div>
              <p className="text-xl font-semibold">Your kindness could be someone’s turning point.</p>
              <p className="mt-1 text-sm text-white/60">Start with a profile. Be there when it matters.</p>
            </div>
            <Homebutton />
          </div>
        </section>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="font-bold tracking-[0.14em] text-slate-700">BLOODAPP</p>
            <p>Made for people who show up for one another.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}