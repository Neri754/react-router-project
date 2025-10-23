import { useState } from "react";
import movies_data from "../data";
import AddMovies from "./AddMovies";
import MovieCard from "./MovieCard";
import Filter from "./Filter";

const MovieList = ({ movies }) => {
  const [allMovies, setAllMovies] = useState(movies_data);
  return (
    <>
      <AddMovies allMovies={allMovies} setAllMovies={setAllMovies} />
      <Filter setAllMovies={setAllMovies} />

      <div className=" mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 py-10 px-4">
        {allMovies.map((item) => {
          return (
            <MovieCard
              key={item.id}
              title={item.title}
              //   description={item.description}
              poster_url={item.poster_url}
              //   rating={item.rating}
              movie_id={item.id}
            />
          );
        })}
      </div>
    </>
  );
};

export default MovieList;
