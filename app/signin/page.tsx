"use client"
import Topbar from "../components/topbar";
import axios from "axios";
import { useState } from "react";
import toast,{ Toaster } from "react-hot-toast";
import { useRouter } from 'next/navigation'
import { LoadingMark } from "../components/loading-screen";
export default  function Home() {
    const router = useRouter();
  const [email,setemail]=useState("");
  const [password,setpassword]=useState("");
    const [loading,setLoading]=useState(false);
   async function userSignin    ()
   {
        setLoading(true);
      try{
        const res=await axios.post("/api/user/signin",{
        "email":email,
        "password":password,
        
        },{ withCredentials: true })

        
    if (res.data.msg === "inputs are not valid") {
      toast.error("Check the inputs");
    }
     else if (res.data.msg === "incorrect password") {
      toast.error("Incorrect password");
    } 
    else if (res.data.msg === "user not found") {
      toast.error("Please signup before login");
      router.push("/signup");
    }
     else {
      toast.dismiss();
      toast.success("Welcome back");
      router.push("../home");
    }
      }catch
      {
        toast.error("check the inputs");
      } finally {
        setLoading(false);
      }
   }

  return (
    <div className="min-h-screen">
      <Topbar />
      <main className="auth-page">
        <section className="auth-card">
          <p className="auth-eyebrow">Welcome back</p>
          <h2 className="auth-title">Sign in to BloodApp</h2>
          <p className="auth-description">Find your community and continue making a difference.</p>

          <label className="form-field mt-7">
            <span className="form-label">Email address</span>
            <input className="form-control" onChange={(e)=>setemail(e.target.value)} placeholder="you@example.com" type="email" autoComplete="email" />
          </label>
          <label className="form-field">
            <span className="form-label">Password</span>
            <input className="form-control" onChange={(e)=>setpassword(e.target.value)} placeholder="Your password" type="password" autoComplete="current-password" />
          </label>

          <button className="primary-action mt-6 w-full" onClick={userSignin} disabled={loading}>
            {loading ? (
              <>
                <LoadingMark className="mr-2 h-5 w-5" />
                Signing in…
              </>
            ) : (
              "Sign in"
            )}
          </button>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-5 text-sm text-slate-600">
            <p>New to BloodApp?</p>
            <button className="font-bold text-rose-700 hover:text-rose-900" onClick={()=>router.push('/signup')}>Create an account</button>
          </div>
        </section>
      </main>
      <Toaster />
    </div>
  );
}
