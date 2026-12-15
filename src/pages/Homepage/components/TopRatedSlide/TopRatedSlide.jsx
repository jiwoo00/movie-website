import React from "react";
import { useTopRatedQuery } from "../../../../hooks/topRatedMovies";

import "react-multi-carousel/lib/styles.css";
import RawCarousel from "react-multi-carousel";
import MovieCard from "../MovieCard/MovieCard";
import "./TopRatedSlide.style.css";

const Carousel = RawCarousel?.default || RawCarousel;
console.log(RawCarousel);

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 6,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const PopularMovieSlide = () => {
  const { data, isLoading, isError, error } = useTopRatedQuery();
  console.log("toprated", data);

  if (isLoading) {
    return <h1>loading</h1>;
  }
  if (error) {
    return <alert variant="danger">{error.message}</alert>;
  }
  return (
    <div>
      <h3>Popular Movies</h3>
      <Carousel
        responsive={responsive}
        infinite={true}
        containerClass="carousel-container"
        itemClass="movie-slider p-1"
      >
        {data.results.map((movie, index) => (
          <MovieCard movie={movie} key={index} />
        ))}
      </Carousel>
    </div>
  );
};

export default PopularMovieSlide;
