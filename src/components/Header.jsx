import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import{signOut} from "firebase/auth";
import{useSelector} from "react-redux";

const Header = () => {
  const user=useSelector(store=>store.user);
  const navigate=useNavigate();
  const handleSignOut=()=>{
    signOut(auth).then(()=>{
      navigate("/")
    }). catch(()=>{
      navigate("/error")
    })
  };
  return (
    <div className=" flex justify-between absolute w- w-screen px-3 py-2 bg-linear-to-b from-black z-10">
     <img className="w-40" src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-05-14/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8b1-7864-8e94-75a86b260122/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
     alt="Netflix_Logo"/>
   
    {user && (<div className= "p-3">
      <img className="h-10 w-10" alt="usericon" src={user?.photoURL || "https://via.placeholder.com/150"} style={{ filter: "hue-rotate(140deg)" }}/>
      <button className="font-bold text-white cursor-pointer" onClick={handleSignOut}>Sign Out</button>
    </div>
    )}
    </div>
    

    
  );
};

export default Header;