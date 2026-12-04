"use client"
import { useRouter } from "next/navigation"
export default function Homebutton(){
    const router=useRouter()
    return (
      <button
        type="button"
        onClick={()=>{router.push('/signup')}}
        className="primary-action min-w-36"
      >
        Get started
      </button>
    );
}