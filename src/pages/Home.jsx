import { useState, useEffect } from "react"
import MovieCard from "../components/MovieCard"
import { getPopularMovies, searchMovies } from "../Services/Api"



function Home() {

    const [searchQuery, setSearchQuery] = useState("")
    const [movies, setMovies] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)


    useEffect(()=> {
      const loadPopularMovies = async()=>{

        setLoading(true)

      
      try{
        const popularMovies = await getPopularMovies()
        setMovies(popularMovies)
        setLoading(false)
      }

      catch(err){
        console.log(err.message)
        setError("Failed to load Movies...")
        setLoading(true)
      }
    }

    loadPopularMovies();

    },[])


    const handleSearch = (e)=>{
        e.preventDefault();

        if(!searchQuery.trim()) return
        
        setSearchQuery("");
    }

    function handleSumbit(){

    }


  return (
    <div>

        
      <form onSubmit={handleSearch} action="" className="flex justify-center mb-10">
        <input type="text" placeholder="Search for Movies..." onChange={(e)=> setSearchQuery(e.target.value)} className="px-7 bg-white p-1 mr-3 rounded" />
        <button onClick={handleSumbit} type="submit" className="py-2 px-9 rounded bg-cyan-500">Search</button>
      </form>
       
      { loading && <h2>Loading...</h2>}
      { error && <h2>{null}</h2>}

       <div className=" grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1">
       {
         movies.map((movie)=> movie.title.toLowerCase().startsWith(searchQuery) && <MovieCard movie={movie} key={movie.id} />)
        }
       </div>

    </div>
  )
}

export default Home