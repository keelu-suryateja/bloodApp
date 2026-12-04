import prisma from "@/db";
import type { User } from "@/prisma/generated/client";
import Appbar from "../components/appbar";

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default async function Home() {
  const data = await prisma.user.findMany({
    take: 50,
  });

  const activeDonorCount = data.filter((user: User) => user.isactive).length;
  const donorCounts = data.reduce<Record<string, number>>((counts, user: User) => {
    counts[user.bloodtype] = (counts[user.bloodtype] ?? 0) + 1;
    return counts;
  }, {});
  const bloodGroupSummary = bloodTypes
    .map((bloodtype) => ({ bloodtype, count: donorCounts[bloodtype] ?? 0 }))
    .filter((group) => group.count > 0);

  return (
    <div className="min-h-screen bg-[#f7f7fa]">
      <Appbar />
      <main className="content-wrap">
        <section className="directory-hero md:grid-cols-[1.2fr_0.8fr]">
          <div className="p-6 sm:p-9 lg:p-12">
            <p className="auth-eyebrow">BloodApp · The donor directory</p>
            <h1 className="max-w-2xl font-serif text-4xl leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Meet the people
              <span className="mt-1 block italic text-rose-800">behind the hope.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Every profile represents someone willing to show up for another person. Explore the community and see who is ready to help.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-slate-200 pt-6">
              <div>
                <p className="text-2xl font-semibold tracking-tight text-slate-900">{data.length}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">Members listed</p>
              </div>
              <div className="h-10 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <p className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  {activeDonorCount}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">Available to help</p>
              </div>
            </div>
          </div>

          <div className="flex min-h-72 flex-col items-center justify-center gap-5 border-t border-slate-200/80 bg-white/45 p-6 md:border-l md:border-t-0 sm:p-9">
            <div className="directory-art" aria-hidden="true">
              <span className="directory-art-tag directory-art-tag-one">A+</span>
              <span className="directory-art-tag directory-art-tag-two">O−</span>
              <div className="directory-art-core">
                <svg viewBox="0 0 48 56" fill="none" className="h-10 w-9" aria-hidden="true">
                  <path d="M24 3C19 12 7 26 7 36a17 17 0 0 0 34 0C41 26 29 12 24 3Z" fill="currentColor" />
                  <path d="M17 37c.7 4 3.4 6.5 7.5 7" stroke="white" strokeOpacity=".7" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <p className="max-w-xs text-center font-serif text-lg italic text-slate-600">
              A circle of care, made stronger by every donor.
            </p>
          </div>
        </section>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <section aria-labelledby="donor-directory-title">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="auth-eyebrow">Our circle</p>
                <h2 id="donor-directory-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Community members
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                  A community is more than a list of names. It is people choosing to be there for one another.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {activeDonorCount} available to help
              </span>
            </div>

            {data.length > 0 ? (
              <div className="community-constellation grid grid-cols-2 gap-2 p-4 sm:grid-cols-3 sm:gap-3 sm:p-6" role="list">
                {data.map((user: User, index: number) => (
                  <article key={user.id} className="community-node" role="listitem">
                    <span className="directory-index absolute left-3 top-3 sm:left-4 sm:top-4">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="relative">
                      <span className={`community-avatar ${user.isactive ? "" : "community-avatar-paused"}`}>
                        {user.username.trim().charAt(0).toUpperCase() || "?"}
                      </span>
                      <span
                        className={`community-status-dot ${user.isactive ? "" : "community-status-dot-paused"}`}
                        aria-hidden="true"
                      />
                      <span className="community-blood-badge">{user.bloodtype}</span>
                    </div>
                    <h3 className="mt-4 max-w-full truncate font-serif text-lg font-semibold text-slate-900">
                      {user.username}
                    </h3>
                    <p className={`mt-1 text-[11px] font-medium ${user.isactive ? "text-emerald-700" : "text-slate-400"}`}>
                      {user.isactive ? "Available to help" : "Currently unavailable"}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="surface-card px-6 py-14 text-center">
                <p className="text-lg font-semibold text-slate-800">The community is just getting started</p>
                <p className="mt-2 text-sm text-slate-500">Donor profiles will appear here as people join.</p>
              </div>
            )}
          </section>

          <aside className="surface-card p-5 sm:p-6">
            <p className="auth-eyebrow">Community snapshot</p>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Blood groups represented</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              A look at the different blood groups in this community.
            </p>

            {bloodGroupSummary.length > 0 ? (
              <ul className="mt-6 space-y-4">
                {bloodGroupSummary.map(({ bloodtype, count }) => (
                  <li key={bloodtype}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-800">{bloodtype}</span>
                      <span className="text-slate-500">{count} {count === 1 ? "member" : "members"}</span>
                    </div>
                    <div
                      className="h-1.5 overflow-hidden rounded-full bg-slate-100"
                      role="progressbar"
                      aria-label={`${bloodtype} members`}
                      aria-valuemin={0}
                      aria-valuemax={data.length}
                      aria-valuenow={count}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-rose-400 to-rose-700"
                        style={{ width: `${(count / data.length) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                Blood group information will appear as members join.
              </p>
            )}

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="flex items-center gap-2 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Available to help
              </p>
              <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-slate-300" aria-hidden="true" />
                Currently unavailable
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
