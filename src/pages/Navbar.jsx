import { Link } from "react-router-dom"



function Navbar() {

  return (
    <div>
        <nav className=" flex mb-10 justify-between mt-1 bg-white p-4"> 

        <div className="mr-4">
            <Link to="/" className="active:text-red-500">Movie App</Link>
        </div>

        <div className="mr-4">
        <Link to="/" className="mr-3 active:text-red-500">Home</Link>
        <Link to="/favourite" className="active:text-red-500">Favourites</Link>
        </div>


        </nav>
    </div>
  )
}

export default Navbar