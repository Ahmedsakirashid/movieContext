// import MovieCard from "./components/MovieCard"

import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Favourite from "./pages/Favourite"
import Navbar from "./pages/Navbar"
import { MovieProvider } from "./Context/MovieContext"



function App() {
  



  return (
    <MovieProvider className="">
      <div className="">


      <Navbar/>

      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/favourite" element={<Favourite/>} />
        </Routes>
      </main>


      </div>
    </MovieProvider>
  )
}

export default App