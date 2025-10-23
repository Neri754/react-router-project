import { useEffect, useState } from "react";
import { useParams } from "react-router";
import movies_data from "../data";
import { Link } from "react-router";

function MovieDetailsPage() {
  const [movieDetails, setMovieDetails] = useState(null);
  const params = useParams();
  console.log(params);

  function findMovieDetails() {
    const ourMovies = movies_data.find(
      (item) => item.id === Number(params.movie_id)
    );
    setMovieDetails(ourMovies);
  }
  useEffect(() => {
    findMovieDetails();
  }, []);
  if (movieDetails === null) {
    return <h1>Searching</h1>;
  }
  console.log(movieDetails);

  return (
    <div>
      <p>{movieDetails.description}</p>
      <p className="font-semibold mb-5">Rating: {movieDetails.rating}</p>
      <iframe
        width="560"
        height="315"
        src={movieDetails.trailer_link}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture;  "
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
      <Link to={"/"}>
        <button className="bg-blue-500 rounded-3xl text-white p-3 my-5">
          Back To Home
        </button>
      </Link>
    </div>
  );
}

export default MovieDetailsPage;
