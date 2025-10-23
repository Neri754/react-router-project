import { Link } from "react-router";

const MovieCard = ({ movie_id, title, description, poster_url, rating }) => {
  return (
    <div className="p-4 border border-gray-100 rounded-md">
      <div>
        <img
          className="h-[300px] w-[500px] object-cover rounded-md"
          src={poster_url}
          alt=""
        />

        <h3 className="font-mono text-lg font-semibold">{title}</h3>
        <p className=" my-4 text-gray-600">{description}</p>
        <p className="text-gray-600">{rating}</p>
        <Link to={`/${movie_id}`}>
          <button className="bg-blue-500 rounded-3xl text-white p-3">
            View More
          </button>
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;
