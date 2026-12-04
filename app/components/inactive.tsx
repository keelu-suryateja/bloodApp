"use client"

import axios from "axios"

import {toast, Toaster} from "react-hot-toast";
export default  function Inactivebutton({props}:{props:{"email":string,"call":string}}){
 
    async function inactivehandler(){
        const res= await axios.put("/api/user/inactive",{ "email":props.email,"call":props.call });
      
        if(res.data.msg==="success")
        {
            toast.success("You are inactive now",{duration:4000});
        }
        else
        {
            toast.error("Try again later")
        }
    }

    async function activehandler(){
        const res= await axios.put("/api/user/inactive", {"email": props.email,"call":props.call} );
      
        if(res.data.msg==="success")
        {
            toast.success("You are active now",{duration:4000});
        }
        else
        {
            toast.error("Try again later")
        }
    }
    return (
      <>
        <Toaster />
        {props.call === "active" ? (
          <button type="button" onClick={activehandler} className="secondary-action w-full sm:flex-1">
            Set available
          </button>
        ) : (
          <button type="button" onClick={inactivehandler} className="secondary-action w-full sm:flex-1">
            Set unavailable
          </button>
        )}
      </>
    );
}