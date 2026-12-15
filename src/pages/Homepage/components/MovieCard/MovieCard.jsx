import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Badge } from "react-bootstrap";
import "./MovieCard.style.css";
import { useMovieGenreQuery } from "../../../../hooks/useMovieGenre";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const { data: genreData } = useMovieGenreQuery();

  const showGenre = (genreIdList) => {
    if (!genreData) return [];
    const genreNameList = genreIdList.map((id) => {
      const genreObj = genreData.find((genre) => genre.id === id);
      return genreObj.name;
    });

    return genreNameList;
  };

  return (
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
      <div
        style={{
          background:
            "url(" +
            `https://image.tmdb.org/t/p/w533_and_h300_face${movie.backdrop_path}` +
            ")",
        }}
        className="movie-card"
      >
        <div className="overlay">
          <h2>{movie.title}</h2>
          {showGenre(movie.genre_ids).map((genre, index) => (
            <Badge style={{ margin: 5 }} bg="danger" key={index}>
              {genre}
            </Badge>
          ))}

          <div className="movie-meta">
            <img
              width="20px"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_q1VLily4AHvvXRUxyIokjhAydV1g4uvq4MdN-EylEw&s=10"
            />
            {movie.vote_average}
            <span style={{ marginLeft: "5px" }}>👥{movie.popularity}</span>
            <br></br>
            {movie.adult ? (
              <span className="over18">Over18</span>
            ) : (
              <span className="over18">Under18</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
