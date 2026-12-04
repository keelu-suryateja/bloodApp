"use client"
import { useRouter } from "next/navigation";
export default function ContactButton(){
    const router=useRouter()
    function contacthandler(){
        router.push('/contact');
    }
    return (
      <button type="button" className="secondary-action" onClick={contacthandler}>
        Contact information
      </button>
    );
}