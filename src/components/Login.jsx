import { useState, useRef} from "react";
import Header from "./Header";
import {checkValidData} from "../utils/validate";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword,updateProfile } from "firebase/auth";
import{auth} from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import{addUser} from"../utils/userSlice";




const Login=()=>{
   const[isSignInForm,setIsSignInForm]=useState(true);
   const email=useRef(null);
   const password=useRef(null);
   const fullName=useRef(null);
   const[errorMessage,setErrorMessage]=useState(null);
   const navigate=useNavigate();
   const dispatch=useDispatch();
  
   const handleButtonClick=()=>{
      console.log("signUp button Clicked");
      
      const message=checkValidData(email.current.value,password.current.value,isSignInForm ? null : fullName.current.value);
      console.log(message);
      setErrorMessage(message);
      if(message) return;
      //sign up and sign in logic
      if(!isSignInForm){
         // SignUp Logic
         createUserWithEmailAndPassword(auth,email.current.value,password.current.value)
         .then((userCredential)=>{
            const user=userCredential.user;
            updateProfile(user,{displayName:fullName.current.value,photoURL:"https://media.istockphoto.com/id/485371557/nl/foto/twilight-at-spirit-island.jpg?s=612x612&w=0&k=20&c=dpN33HWWjlfFn1br9BTiabyZQ63hlMwL0NBxZYk7IKQ="
         })
         .then(()=>{
           const{uid,email,displayName,photoURL}=auth.currentUser;
           dispatch(addUser({uid:uid,email:email,displayName:displayName,photoURL:photoURL}));
            navigate("/browse")
         })
         .catch((error)=>{ 
            setErrorMessage(error.message);

         });
         })
         .catch((error)=>{
            const errorCode=error.code;
            const errorMessage=error.message;
            setErrorMessage(errorCode+"-"+errorMessage);
         });

      }
      else{
         // SignIn Logic
         signInWithEmailAndPassword(auth,email.current.value,password.current.value)
         .then((userCredential)=>{
            const user=userCredential.user;
            console.log(user);
            navigate("/browse")
         })
         .catch((error)=>{
            const errorCode=error.code;
            const errorMessage=error.message;
            setErrorMessage(errorCode+"-"+errorMessage);
         })

      }

   };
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
         <form onSubmit={(e)=>e.preventDefault()} className="  text-white w-3/12 p-6 gap-4 rounded-lg bg-black/70 my-15">
         <h1 className="py-4 text-3xl mb-4">{isSignInForm? "Sign In":"Sign Up"}</h1>
         <div className="flex flex-col gap-4">
            {!isSignInForm && <input ref={fullName} className="py-3 px-3 mb-4 w-full border border-gray-200 bg-gray-700 rounded-lg text-white" type="text" placeholder="Full Name"/>}
            <input ref={email} className="py-3 px-3 mb-4 w-full border border-gray-200 bg-gray-700 rounded-lg text-white" type="text" placeholder="Email"/>
            <input ref={password}className="py-3 px-3 w-full mb-4  border border-gray-200 bg-gray-700 rounded-lg text-white"  type="password" placeholder="password"/>
            {!isSignInForm && <input className="py-3 px-3 mb-4 w-full border border-gray-200 bg-gray-700 rounded-lg text-white" type="date" placeholder="DOB"/>}
            <p className="text-red-500 py-2 font-bold text-large">{errorMessage}</p>
            <button className="py-3  mb-4 w-full bg-red-700 cursor-pointer  border border-gray-200 rounded-lg" onClick={handleButtonClick}>{isSignInForm ? "Sign In" : "Sign Up"} </button>
            </div>
            <p className=" py-4 px-2 cursor-pointer" onClick={toggleSignInForm} >{isSignInForm?"New to Netflix? Sign Up Now":"Already Registered? Sign In now. "}</p>          
         </form>
         </div>
           
          
         
       </div>
    );
};
export default Login;