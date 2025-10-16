import { NavLink } from "react-router";

// import "./Cards.css";
export const Cards = ({curMovie}) =>
{
   const {Poster , imdbID , Year} = curMovie;
   return(
   <li className="hero-container">
    <div className="main-container">
        <div className="title"><h3>Release Year of Movie {Year}</h3></div>
        <div className="image-container">
            <img src={Poster} alt={imdbID}  />
        </div>
        <div className="ticket-container">
            <div className="ticket-content">

               <NavLink to = {`/movie/${imdbID}`}>
                <button className="ticket-buy-btn">Watch Now</button>
                </NavLink>

            </div>
        </div>
    </div>

   </li>)
}