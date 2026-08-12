import { useState } from "react";
import Header from "./Header";




const Login=()=>{
   const[isSignInForm,setIsSignInForm]=useState(true);
   const toggleSignInForm=()=>{
      setIsSignInForm(!isSignInForm);
   };
      
    return(
       <div className="relative">
         <Header/>
         <div className="absolute">
            <img src="https://assets.nflxext.com/ffe/siteui/vlv3/0ce6c17e-e188-4f13-aaf2-6366e12ba739/web/NL-en-20260803-TRIFECTA-perspective_edb0f7d9-3c0d-4940-aabe-38ae2c6212c6_large.jpg"
            alt="Background_Image"/>
         </div>
         <div className="relative min-h-screen items-center justify-center flex gap-6 rounded-lg ">
         <form className="  text-white w-3/12 p-6 gap-4 rounded-lg bg-black/70 my-15">
         <h1 className="py-4 text-3xl mb-4">{isSignInForm? "Sign In":"Sign Up"}</h1>
         <div className="flex flex-col gap-4">
            {!isSignInForm && <input className="py-3 px-3 mb-4 w-full border border-gray-200 bg-gray-700 rounded-lg text-white" type="text" placeholder="Full Name"/>}
            <input className="py-3 px-3 mb-4 w-full border border-gray-200 bg-gray-700 rounded-lg text-white" type="text" placeholder="Email"/>
            <input className="py-3 px-3 w-full mb-4  border border-gray-200 bg-gray-700 rounded-lg text-white"  type="password" placeholder="password"/>
            {!isSignInForm && <input className="py-3 px-3 mb-4 w-full border border-gray-200 bg-gray-700 rounded-lg text-white" type="date" placeholder="DOB"/>}
            <button className="py-3  mb-4 w-full bg-red-700 cursor-pointer  border border-gray-200 rounded-lg">Sign In</button>
            </div>
            <p className=" py-4 px-2 cursor-pointer" onClick={toggleSignInForm} >{isSignInForm?"New to Netflix? Sign Up Now":"Already Registered? Sign In now. "}</p>          
         </form>
         </div>
           
          
         
       </div>
    );
};
export default Login;