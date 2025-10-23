import { useState } from "react";
import Filter from "./components/Filter";
import MovieList from "./components/MovieList";
import movies_data from "./data";
import AddMovies from "./components/AddMovies";
import { Routes, Route } from "react-router";
import MovieDetailsPage from "./components/MovieDetailsPage";
Route;

const App = () => {
  // All movies initially come from your data.js
  const [allMovies, setAllMovies] = useState(movies_data);
  return (
    <Routes>
      <Route path="/">
        <Route index element={<MovieList movies={allMovies} />} />
        <Route path=":movie_id" element={<MovieDetailsPage />} />
      </Route>
    </Routes>
  );
};

export default App;
