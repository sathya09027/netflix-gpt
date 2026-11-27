import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import{signOut} from "firebase/auth";
import{useSelector} from "react-redux";
import { useEffect} from "react";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";

import {addUser,removeUser} from "../utils/userSlice";
import { Logo } from "../utils/constants";

const Header = () => {
  const dispatch=useDispatch();
  const user=useSelector(store=>store.user);
  const navigate=useNavigate();
  const handleSignOut=()=>{
    signOut(auth).then(()=>{
      navigate("/")
    }). catch(()=>{
      navigate("/error")
    })
  };
  useEffect(()=>{
    const unsubscribe=onAuthStateChanged(auth,(user)=>{
        if(user){
            const{uid,email,displayName,photoURL}=user;
            dispatch(addUser({uid:uid,email:email,displayName:displayName,photoURL:photoURL}));
            navigate("/browse");
            
        }
        else{
            dispatch(removeUser());
            navigate("/");
        }
    });
    return()=>unsubscribe();

  },[]);
  return (
    <div className=" flex justify-between absolute w- w-screen px-3 py-2 bg-linear-to-b from-black z-10">
     <img className="w-40" src={Logo}
     alt="Netflix_Logo"/>
   
    {user && (<div className= "p-3">
      <img className="h-10 w-10" alt="usericon" src={user?.photoURL || "https://via.placeholder.com/150"} style={{ filter: "hue-rotate(150deg)" }}/>
      <button className="font-bold text-white cursor-pointer" onClick={handleSignOut}>Sign Out</button>
    </div>
    )}
    </div>
    

    
  );
};

export default Header;