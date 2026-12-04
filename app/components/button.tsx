"use client"
import { useRouter } from "next/navigation"
 export default function Navbutton({props}:{props:string}){
    const router=useRouter();
    function requestpage(){
        
        if(props==="Request")
        router.push("/requestpage")
        else if(props=="Profile")
        router.push('/profile')
        else
        router.push("/alerts")
    }
    return (
        <button
            type="button"
            onClick={requestpage}
            className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-900 focus-visible:outline-white"
        >
            {props}
        </button>
    );

 }