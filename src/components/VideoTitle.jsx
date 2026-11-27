import { Play,Info } from "lucide-react";

const VideoTitle=(props)=>{
   
    
    return(
        <div className="w-screen aspect-video pt-[15%] px-12 absolute text-white bg-linear-to-r from-black">
          <h1 className="text-2xl md:text-4xl font-bold mb-4">{props.title}</h1> 
          <h2 className="text-lg w-1/3 mb-6">{props.overview}</h2>
          <div className="flex gap-4">
          <button className="flex items-center text-xl bg-white px-10 text-black rounded-lg p-2 hover:bg-gray-400 transition duration-300"><Play className="w-4 h-4 text-black mr-2" />Play</button>
          <button className="flex items-center text-xl bg-white px-10 text-black rounded-lg p-2 hover:bg-gray-400 transition duration-300"><Info className="w-5 h-5 text-black mr-2" />More Info</button>
          </div> 
          
        </div>);
    
};
export default VideoTitle;