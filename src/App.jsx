import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter } from "react-router-dom"
import { RouterProvider } from "react-router-dom"
import { Home } from "./assets/Pages/Home"
import { About } from "./assets/Pages/About"
import { Movie } from "./assets/Pages/Movie"
import { Contact, contactData } from "./assets/Pages/Contact"
import { Error } from './assets/Pages/Error';
import { AppLayout } from "./Layouts/AppLayout"
import { getData } from './api/getData';
import { MovieDetails } from './UI/MovieDetails';
import { getMovieDetails } from './api/getMovieDeatails';
// import "./App.css"

function App() {
const router = createBrowserRouter([
  {
    path : "/",
    element: <AppLayout/>,
    errorElement:<Error/>,
    children: [
      
  {

    path : "/",
    element: <Home/>,

  },
  {
    path : "/about",
    element: <About/>,

  },
  {
    path : "/movie",
    element: <Movie/>,
    loader : getData,

  },
  {
    path : "/movie/:movieID",
    element: <MovieDetails/>,
    loader : getMovieDetails,
  },
  {
    path : "/contact",
    element: <Contact/>,
    action: contactData,

  },

    ]

  },
  
])

  return (
    <>
    <RouterProvider router={router}/>
    </>
  )
}

export default App
