import Header from "./Header";
import useNowPlayingMovies from "./hooks/useNowPlayingMovies";
import MainContainer from "./mainContainer";
import SecondContainer from "./secondContainer";


const Browse = () => {
   useNowPlayingMovies();
   return (
    <div>
      <Header/>
      <MainContainer/>
      <SecondContainer/>
    </div>
  );
};

export default Browse;
