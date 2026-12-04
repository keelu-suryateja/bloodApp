"use client"
import Topbar from "../components/topbar";
import axios from "axios";
import { useState } from "react";
import toast,{ Toaster } from "react-hot-toast";
import { useRouter } from 'next/navigation';
import { LoadingMark } from "../components/loading-screen";

export default function Home() {
  const router = useRouter();
  const [username,setusername]=useState("");
  const [email,setemail]=useState("");
  const [password,setpassword]=useState("");
  const [blood,setblood]=useState("");
  const [location,setLocation]=useState("");
  const [otp,setOtp]=useState("");
  const [showOtp,setShowOtp]=useState(false);
  const [loading,setLoading]=useState(false);
  const [verificationToken,setVerificationToken]=useState("");


  async function requestOtp() {
    setLoading(true);
    setVerificationToken("");
    setOtp("");
    try {
      const response=await axios.post('/api/user/check',{email});
      if(response.data.exists)
      {
         toast.error("Email already exists" ,{duration:3000});
         router.push('/signin');
         return;
      }
      const res = await axios.post("/api/user/otp", { email });
      if (res.data.msg === "OTP stored successfully") {
        toast.success("OTP sent to your email!");
        setShowOtp(true); // show OTP input
      }
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.msg
        : undefined;
      if (message === "email already registered") {
        toast.error("This email already has an account");
        router.push("/signin");
      } else {
        toast.error("Failed to send OTP");
      }
    } finally {
      setLoading(false);
    }
  }


  async function verifyOtpAndSignup() {
    setLoading(true);
    try {
      let signupProof = verificationToken;
      if (!signupProof) {
        const verifyRes = await axios.post("/api/user/verify", { email, otp });
        if (verifyRes.data.msg !== "Verified") {
          toast.error("Invalid or expired verification code");
          return;
        }
        signupProof = verifyRes.data.verificationToken;
        setVerificationToken(signupProof);
      }

      const signupRes = await axios.post("/api/user/signup", {
        email,
        password,
        bloodtype: blood,
        username,
        location,
        verificationToken: signupProof,
      }, { withCredentials: true });

      if (signupRes.data.msg === "successful signup") {
        toast.success("Thank you for signing up!");
        router.push("/home");
      }
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.msg
        : undefined;
      if (message === "email already registered") {
        toast.error("This email already has an account");
        router.push("/signin");
      } else if (message === "inputs are not valid") {
        toast.error("Check the inputs");
        toast("Password: min 6 chars, bloodtype: B+/AB-, valid email", { duration: 7000 });
      } else if (message === "Email verification required") {
        setVerificationToken("");
        setShowOtp(false);
        setOtp("");
        toast.error("Please verify your email before signing up");
      } else if (message === "Invalid or expired OTP") {
        setShowOtp(false);
        setOtp("");
        toast.error("Invalid or expired verification code");
      } else {
        toast.error("Verification failed");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      <Topbar />
      <main className="auth-page">
        <section className="auth-card">
          <p className="auth-eyebrow">Join the community</p>
          <h2 className="auth-title">Create your account</h2>
          <p className="auth-description">A few details help connect you with the right people when it matters.</p>

          <div className="mt-7 grid gap-x-4 sm:grid-cols-2">
            <label className="form-field sm:col-span-1">
              <span className="form-label">Username</span>
              <input className="form-control" onChange={(e)=>setusername(e.target.value)} placeholder="Your name" autoComplete="name" />
            </label>
            <label className="form-field sm:col-span-1">
              <span className="form-label">Email address</span>
              <input className="form-control" onChange={(e)=>setemail(e.target.value)} placeholder="you@example.com" type="email" autoComplete="email" />
            </label>
            <label className="form-field sm:col-span-1">
              <span className="form-label">Password</span>
              <input className="form-control" onChange={(e)=>setpassword(e.target.value)} placeholder="At least 6 characters" type="password" autoComplete="new-password" />
            </label>
            <label className="form-field sm:col-span-1">
              <span className="form-label">Location</span>
              <input className="form-control" onChange={(e)=>setLocation(e.target.value)} placeholder="City or area" autoComplete="address-level2" />
            </label>
            <label className="form-field sm:col-span-2">
              <span className="form-label">Blood type</span>
              <input className="form-control" onChange={(e)=>setblood(e.target.value)} placeholder="For example, B+ or AB-" />
            </label>
          </div>

          {!showOtp ? (
            <button className="primary-action mt-6 w-full" onClick={requestOtp} disabled={loading}>
              {loading ? (
                <>
                  <LoadingMark className="mr-2 h-5 w-5" />
                  Requesting code…
                </>
              ) : (
                "Request verification code"
              )}
            </button>
          ) : (
            <div className="mt-5 rounded-2xl bg-rose-50/70 p-4">
              <p className="text-sm font-semibold text-slate-700">Check your inbox</p>
              <p className="mt-1 text-sm text-slate-500">Enter the verification code sent to your email.</p>
              <label className="form-field">
                <span className="form-label">Verification code</span>
                <input className="form-control" value={otp} onChange={(e)=>setOtp(e.target.value)} placeholder="Enter code" inputMode="numeric" autoComplete="one-time-code" />
              </label>
              <button className="primary-action mt-4 w-full" onClick={verifyOtpAndSignup} disabled={loading}>
                {loading ? (
                  <>
                    <LoadingMark className="mr-2 h-5 w-5" />
                    Creating your account…
                  </>
                ) : (
                  "Verify code and sign up"
                )}
              </button>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-5 text-sm text-slate-600">
            <p>Already have an account?</p>
            <button className="font-bold text-rose-700 hover:text-rose-900" onClick={()=>router.push('/signin')}>
              Sign in
            </button>
          </div>
        </section>
      </main>
      <Toaster />
    </div>
  );
}
