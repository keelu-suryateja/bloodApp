import prisma from "@/db";
import { verify } from "jsonwebtoken";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import LogoutButton from "../components/logout";
import Inactivebutton from "../components/inactive";
import Topbar from "../components/topbar";
export default async function Profile() {
  const cookieStore = cookies(); // no await
 const token = (await cookieStore).get("token")?.value;

  if (!token) {
    redirect("/signin");
  }

  let email: string;
  try {
    const decoded = verify(token, process.env.JWT_PASS!);
    if (typeof decoded === "string" || typeof decoded.email !== "string") {
      redirect("/signin");
    }
    email = decoded.email;
  } catch {
    redirect("/signin");
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    redirect("/signin");
  }

  return (
      <div className="min-h-screen">
        <Topbar />
        <main className="content-wrap">
          <section className="surface-card mx-auto max-w-2xl overflow-hidden">
            <div className="site-header px-6 py-8 sm:px-9">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-200">Your account</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight">{user.username}</h1>
              <p className="mt-2 text-sm text-white/70">{user.email}</p>
            </div>

            <div className="p-6 sm:p-9">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Blood type</p>
                  <p className="mt-3"><span className="blood-chip">{user.bloodtype}</span></p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Location</p>
                  <p className="mt-3 font-semibold text-slate-800">{user.location || "Not provided"}</p>
                </div>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-6">
                <div className="mb-4">
                  <h2 className="font-bold text-slate-900">Donation availability</h2>
                  <p className="mt-1 text-sm text-slate-500">Update whether you can currently respond to requests.</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Inactivebutton props={{ email: user.email, call: "not active" }} />
                  <Inactivebutton props={{ email: user.email, call: "active" }} />
                </div>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-5">
                <LogoutButton />
              </div>
            </div>
          </section>
        </main>
      </div>
  );
}
