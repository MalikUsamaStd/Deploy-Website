import { useLoaderData } from "react-router";
import "./MovieDetails.css";

export const MovieDetails = () => {
  const movieData = useLoaderData();

  const {
    Poster,
    Title,
    Actors,
    Awards,
    BoxOffice,
    Country,
    Plot,
    Released,
    imdbRating,
  } = movieData;

  return (
    <li className="heroes-container">
      <div className="main-containers">
        <div className="image1-container">
          <img src={Poster} alt={Title} />
        </div>
        <div className="Details">
          <h2>{Title}</h2>
          <div className="Actors">
            <p><strong>Actors:</strong> {Actors}</p>
            <p><strong>Awards:</strong> {Awards}</p>
            <p><strong>Box Office:</strong> {BoxOffice}</p>
            <p><strong>Country:</strong> {Country}</p>
            <p><strong>Story:</strong> {Plot}</p>
            <p><strong>Released:</strong> {Released}</p>
            <p><strong>IMDb Rating:</strong> ⭐ {imdbRating}</p>
          </div>
        </div>
      </div>
    </li>
  );
};
