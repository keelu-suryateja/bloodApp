"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function Dropbutton() {
  const [open, setOpen] = useState(false);
  const router=useRouter();
  const style="rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-rose-50 hover:text-rose-700"
  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Toggle navigation menu"
        className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
      >
        Menu
      </button>

      {open && (
        <div className="absolute right-0 top-full z-20 mt-2 flex min-w-40 flex-col gap-1 rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
          <button type="button" className={style} onClick={()=>{setOpen(false); router.push('/alerts')}}>Alerts</button>
          <button type="button" className={style} onClick={()=>{setOpen(false); router.push('/requestpage')}}>Request</button>
          <button type="button" className={style} onClick={()=>{setOpen(false); router.push('/profile')}}>Profile</button>
        </div>
      )}
    </div>
  );
}
