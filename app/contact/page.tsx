import prisma from "@/db"
import { verify } from "jsonwebtoken"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import Topbar from "../components/topbar"
import type { InteractionGetPayload } from "@/prisma/generated/models/Interaction";
export default async function Contactinfo(){
    
    const cookiesStore=cookies()
    const token=(await cookiesStore).get("token")?.value

    if(!token)
    {
        redirect('/signin')
    }
    const decode=verify(token,process.env.JWT_PASS!) as {email:string}
    const user_id=await prisma.user.findUnique({
        where:{
            email:decode.email
        }
    })
    if(user_id==null)
    {
        redirect('/signin')
    }
    
    const data=await prisma.interaction.findMany({
        where:{
            userid:user_id.id,
            status:"pending"
        },
        include:{
            Post:true
        },
        
    })
    
    return (
      <div className="min-h-screen">
        <Topbar />
        <main className="content-wrap">
          <div className="mb-8">
            <p className="auth-eyebrow">Donation contacts</p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Thank you for stepping up</h1>
            <p className="mt-2 text-slate-500">Contact details for the requests you accepted.</p>
          </div>
          {data.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {data.map((interaction: InteractionGetPayload<{ include: { Post: true } }>) => (
                <article className="surface-card p-6" key={interaction.id}>
                  <p className="text-xs font-bold uppercase tracking-wide text-rose-700">Accepted request</p>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">{interaction.Post.reciever}</h2>
                  <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
                    <p><span className="font-semibold text-slate-500">Phone</span><span className="ml-3 text-slate-800">{interaction.Post.phonenumber}</span></p>
                    <p><span className="font-semibold text-slate-500">Location</span><span className="ml-3 text-slate-800">{interaction.Post.location}</span></p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="surface-card px-6 py-14 text-center">
              <p className="text-lg font-semibold text-slate-800">No accepted requests yet</p>
              <p className="mt-2 text-sm text-slate-500">When you accept a request, contact details will appear here.</p>
            </div>
          )}
        </main>
      </div>
    );
}