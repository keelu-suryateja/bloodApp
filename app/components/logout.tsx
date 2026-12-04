"use client"

import axios from "axios";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
export  default  function LogoutButton(){
     const router=useRouter();
    async function logout(){
       const res= await axios.post('/api/user/logout');
       if(res.data.msg=="success")
       {
        toast.success("You are logged out",{duration:2000})
         router.push('/signup');
       }
       else
       {
        toast.error("Try later");
       }
    }
    return (
      <>
        <Toaster />
        <button type="button" onClick={logout} className="secondary-action w-full border-rose-100 text-rose-700 hover:bg-rose-50">
          Sign out
        </button>
      </>
    );
}