import React from "react";
import { useParams } from "react-router-dom";
import { useByIdQuery } from "../../hooks/findByIdMovies";
import { useImdbMoviesQuery } from "../../hooks/idmbMovies";
import { Container, Row, Col } from "react-bootstrap";
import "./MovieLink.style.css";
const MovieLink = () => {
  const { movie_id } = useParams();

  const { data, isLoading, isError, error } = useByIdQuery(movie_id);
  const imdbId = data?.id;
  const { data: youtube } = useImdbMoviesQuery(imdbId);

  if (isLoading) {
    return <h1>loading</h1>;
  }
  if (error) {
    return <alert variant="danger">{error.message}</alert>;
  }

  console.log("byid", data);

  console.log("imdb", youtube);

  const youtubeVideos = youtube?.filter((video) => video.site === "YouTube");
  console.log("youtub", youtubeVideos);

  const trailers = youtubeVideos?.find((video) => video.type === "Trailer");
  const targetVideo1 = trailers?.[0] || youtubeVideos?.[0];
  const targetVideo2 = trailers?.[1] || youtubeVideos?.[1];
  return (
    <Container>
      <Row>
        <Col>
          <img
            src={`https://image.tmdb.org/t/p/w533_and_h300_face${data.backdrop_path}`}
          ></img>
        </Col>
        <Col>
          <h1>{data.original_title}</h1>
        </Col>
      </Row>
      <Row>
        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItem: "flex-start",
            padding: "30px",
          }}
        >
          {targetVideo1 && (
            <div style={{ flex: 1, midwidth: 0 }}>
              <h3>Trailer 1 </h3>
              <iframe
                width="90%"
                height="315"
                src={`https://www.youtube.com/embed/${targetVideo1.key}`}
                title={targetVideo1.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          {targetVideo2 && (
            <div style={{ flex: 1, midwidth: 0 }}>
              <h3>Trailer 2 </h3>
              <iframe
                width="90%"
                height="315"
                src={`https://www.youtube.com/embed/${targetVideo2.key}`}
                title={targetVideo2.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </Row>
    </Container>
  );
};

export default MovieLink;
