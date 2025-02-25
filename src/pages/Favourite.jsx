import { useMovieContext } from "../Context/MovieContext"
import MovieCard from "../components/MovieCard"




function Favourite() {

  const {favourites} = useMovieContext();

  if(favourites.length > 0){
    return (

      <div className="">
        <h1 className="flex justify-center text-3xl text-white font-semibold mb-5">Your Favourite Movies</h1>

      <div className=" grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1">
    {
      favourites.map((movie)=> <MovieCard movie={movie} key={movie.id} />)
    }

    </div></div>
  
    )}



  return (
    <div className="flex justify-center items-center">

      <div className="mt-36 bg-[#4e3cd3] w-[40%] h-52 flex shadow-xl justify-center rounded-2xl">

        <div className="h-screen w-full mt-10">

        <h2 className="font-semibold flex justify-center text-2xl text-white">No Favourite Movie Yet</h2>
        <p className="flex justify-center">Start adding movies to your favourite and they will appear here</p>
      
        </div>
      </div>
    </div>
  )
}

export default Favourite