import { useMovieContext } from "../Context/MovieContext"


function MovieCard({movie}) {

    const {isFavourite, addFavourite, removeFavourite} = useMovieContext()

    const favourites = isFavourite(movie.id)


    const onFavouriteClick =(e)=>{
      e.preventDefault()

        if(favourites) removeFavourite(movie.id)
          else addFavourite(movie)
    }



  return (
    <div className="flex justify-center">
        <div className=" ">

            <img className="lg:w-82 object-cover lg:h-82 bg-red-300 max-md:w-52 max-md:h-52 max-sm:h-44 max-sm:w-44"
             src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />

            <div className=" -left-6 z-10 flex justify-between mb-5 items-center bg-[#4e3cd3] p-2 text-white shadow-1xl shadow-black">
           
           <div className="">
           <h6>{movie.title}</h6>
           <p>{movie.release_date}</p>
           </div>

                <button className="text-3xl" onClick={onFavouriteClick}>{ favourites ? "❤️" : "♥"  } </button>
            </div>
        </div>


           

    </div>
  )
}

export default MovieCard