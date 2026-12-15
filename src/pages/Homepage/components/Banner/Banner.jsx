import React from "react";
import { usePopularMoviesQuery } from "../../../../hooks/usePopularMovies";
import Alert from "react-bootstrap/Alert";
import "./Banner.style.css";

const Banner = () => {
  const { data, isLoading, isError, error } = usePopularMoviesQuery();
  console.log(data);
  if (isLoading) {
    return <h1>loading</h1>;
  }
  if (error) {
    return <alert variant="danger">{error.message}</alert>;
  }
  if (data) {
    return (
      <div
        style={{
          backgroundImage:
            "url(" +
            `https://image.tmdb.org/t/p/w533_and_h300_face${data.results[0].backdrop_path}` +
            ")",
        }}
        className="banner"
      >
        <div className="banner-text">
          <h1>{data?.results[0].title}</h1>
          <p>{data?.results[0].overview}</p>
        </div>
      </div>
    );
  }
};

export default Banner;
