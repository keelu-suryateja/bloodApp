import prisma  from "@/db"
import {verify} from "jsonwebtoken"
import { cookies } from "next/headers";
import Topbar from "./topbar";
import Interactionbutton from "../interaction.tsx/page";
import ContactButton from "./contactbutton";
import { redirect } from "next/navigation";
import type { PostGetPayload } from "@/prisma/generated/models/Post";


export  default async function Result(){
    
    
    const cookieStore=cookies();
    const token=(await cookieStore).get("token")?.value
    if(!token)
    {
        redirect('/signin')
    }
    const decode= await verify(token!,process.env.JWT_PASS!) as { email: string };


    const userblood=await prisma.user.findUnique({
        where:{
            email:decode.email
        },
        select:{
            bloodtype:true
        }
    })
    const userid=await prisma.user.findUnique({
        where:{
            email:decode.email
        },
        select:{
            id:true
        }
    })

    
   
const data = await prisma.post.findMany({
  where: {
    issolved: false,
    bloodtype: userblood!.bloodtype,
    Interaction: {
      none: {
        userid: userid!.id   
      }
    }
  },
  include: {
    Interaction: true 
  }
});
  
   
   return (
     <div className="min-h-screen">
       <Topbar />
       <main className="content-wrap">
         <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
           <div>
             <p className="auth-eyebrow">Donor matches</p>
             <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Requests for your blood type</h1>
             <p className="mt-2 text-slate-500">Choose how you would like to respond to a request.</p>
           </div>
           <ContactButton />
         </div>

         {data.length > 0 ? (
           <div className="grid gap-4">
             {data.map((user: PostGetPayload<{ include: { Interaction: true } }>) => (
               <article key={user.id} className="surface-card flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
                 <span className="blood-chip">{user.bloodtype}</span>
                 <div className="min-w-0 flex-1">
                   <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Blood donation request</p>
                   <h2 className="mt-1 text-lg font-bold text-slate-900">{user.reciever} needs {user.bloodtype} blood</h2>
                   <p className="mt-1 text-sm text-slate-500">Requested from {user.location}</p>
                 </div>
                 <div className="flex gap-3">
                   <Interactionbutton status="Accept" user_id={userid!.id} post_id={user.id} phoneNumber={user.phonenumber} recieverName={user.reciever} />
                   <Interactionbutton status="Reject" user_id={user.requestedBY} post_id={user.id} phoneNumber={user.phonenumber} recieverName={user.reciever} />
                 </div>
               </article>
             ))}
           </div>
         ) : (
           <div className="surface-card px-6 py-14 text-center">
             <p className="text-lg font-semibold text-slate-800">No open requests right now</p>
             <p className="mt-2 text-sm text-slate-500">We’ll show matching requests here when they become available.</p>
           </div>
         )}
       </main>
     </div>
   );
   
}

