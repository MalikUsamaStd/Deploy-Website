import { useLoaderData } from "react-router";
import { Cards } from "../../UI/Cards";
import "../../UI/Cards.css"


export const Movie = () => {
  const movieData = useLoaderData();
  console.log(movieData);

  return (
    <ul>
      {movieData.Search?.map((curMovie) => (
        <Cards key={curMovie.imdbID} curMovie={curMovie} />
      ))}
    </ul>
  );
};
