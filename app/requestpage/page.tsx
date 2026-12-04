"use client";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import * as z from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Topbar from "../components/topbar";
import { LoadingMark } from "../components/loading-screen";

export default function RequestPage() {
  enum BLOOD {
    A_Positive = "A+",
    A_Negative = "A-",
    B_Positive = "B+",
    B_Negative = "B-",
    AB_Positive = "AB+",
    AB_Negative = "AB-",
    O_Positive = "O+",
    O_Negative = "O-",
  }

  const [blood, setBlood] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handlerequest() {
    setLoading(true);

    const schema = z.object({
      bloodtype: z.nativeEnum(BLOOD),
      mobile: z.string().min(10),
      location: z.string().min(1),
    });

    const result = schema.safeParse({ bloodtype: blood, mobile: phone, location });
    if (!result.success) {
      setLoading(false);
      return toast.error("Enter valid inputs: blood type (e.g., B+/AB-), location, and mobile number required",{duration:3000});
    }

    try {
      const res = await axios.post("/api/user/request", {
        bloodtype: blood,
        mobile: phone,
        location,
      });

      if (res.data.msg === "Done") {
        toast.success(
          "Request is completed. Please wait for response, we’ll send an email once we find a donor.",
          { duration: 8000 }
        );
        setTimeout(() => router.push("/home"), 4000);
      } else if (res.data.msg === "Input errors") {
        toast.error("Enter valid inputs. Blood type (example B+/AB-)", { duration: 4000 });
      } else {
        toast.error("Try again after sometime (1 min)");
      }
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        router.push("/signin");
        return;
      }

      toast.error("Server error, please retry.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      <Topbar />
      <Toaster />
      <main className="auth-page">
        <section className="auth-card">
          <p className="auth-eyebrow">Request support</p>
          <h2 className="auth-title">Find a blood donor</h2>
          <p className="auth-description">Share a few details so nearby donors can respond to your request.</p>

          <label className="form-field mt-7">
            <span className="form-label">Blood type</span>
            <input className="form-control" onChange={(e) => setBlood(e.target.value)} placeholder="For example, O+ or AB-" />
          </label>
          <label className="form-field">
            <span className="form-label">Location</span>
            <input className="form-control" onChange={(e) => setLocation(e.target.value)} placeholder="City or area" autoComplete="address-level2" />
          </label>
          <label className="form-field">
            <span className="form-label">Mobile number</span>
            <input className="form-control" onChange={(e) => setPhone(e.target.value)} placeholder="Your contact number" type="tel" autoComplete="tel" />
          </label>

          <button
            className="primary-action mt-6 w-full"
            onClick={handlerequest}
            disabled={loading}
          >
            {loading ? (
              <>
                <LoadingMark className="mr-2 h-5 w-5" />
                Sending your request…
              </>
            ) : (
              "Submit request"
            )}
          </button>
        </section>
      </main>
    </div>
  );
}
