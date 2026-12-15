import React from "react";
import { useParams } from "react-router-dom";
import { useByIdQuery } from "../../hooks/findByIdMovies";
import { useImdbMoviesQuery } from "../../hooks/idmbMovies";
import { Container, Row, Col } from "react-bootstrap";
import { useReviewQuery } from "../../hooks/getReviews";
import "./MovieLink.style.css";
import Review from "../Homepage/components/Review/Review";
const MovieLink = () => {
  const { movie_id } = useParams();

  const { data, isLoading, isError, error } = useByIdQuery(movie_id);
  const imdbId = data?.id;
  const { data: youtube } = useImdbMoviesQuery(imdbId);
  const { data: review } = useReviewQuery(imdbId);

  if (isLoading) {
    return <h1>loading</h1>;
  }
  if (error) {
    return <alert variant="danger">{error.message}</alert>;
  }

  console.log("byid", data);

  console.log("imdb", youtube);
  console.log("review", review);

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
          <h4>{data.tagline}</h4>
          <div className="movie-meta">
            <img
              width="20px"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_q1VLily4AHvvXRUxyIokjhAydV1g4uvq4MdN-EylEw&s=10"
            />
            {data.vote_average}
            <span style={{ marginLeft: "5px" }}>👥{data.popularity}</span>
            {data.adult ? (
              <span className="over18">Over18</span>
            ) : (
              <span className="over18">Under18</span>
            )}
          </div>
          <div className="overview">{data.overview}</div>
          <Container>
            <Row className="align-items-center">
              <Col lg={4}>
                <span
                  style={{
                    paddingLeft: "30px",
                    paddingRight: "30px",
                    borderRadius: "15px",
                    paddingBottom: "10px",
                    paddingTop: "10px",
                    width: "150px",
                  }}
                  className="badge text-bg-danger"
                >
                  Budget
                </span>
              </Col>
              <Col lg={6}>$&nbsp;{data.budget}</Col>
            </Row>
            <Row className="align-items-center">
              <Col lg={4}>
                <span
                  style={{
                    paddingLeft: "30px",
                    paddingRight: "30px",
                    borderRadius: "15px",
                    paddingBottom: "10px",
                    paddingTop: "10px",
                    width: "150px",
                    marginTop: "10px",
                  }}
                  className="badge text-bg-danger"
                >
                  Revenue
                </span>
              </Col>
              <Col lg={6}>$&nbsp;{data.revenue}</Col>
            </Row>
            <Row className="align-items-center">
              <Col lg={4}>
                <span
                  style={{
                    paddingLeft: "30px",
                    paddingRight: "30px",
                    borderRadius: "15px",
                    paddingBottom: "10px",
                    paddingTop: "10px",
                    width: "150px",
                    marginTop: "10px",
                  }}
                  className="badge text-bg-danger"
                >
                  Release Date
                </span>
              </Col>
              <Col lg={6}>{data.release_date}</Col>
            </Row>
            <Row className="align-items-center">
              <Col lg={4}>
                <span
                  style={{
                    paddingLeft: "30px",
                    paddingRight: "30px",
                    borderRadius: "15px",
                    paddingBottom: "10px",
                    paddingTop: "10px",
                    width: "150px",
                    marginTop: "10px",
                  }}
                  className="badge text-bg-danger"
                >
                  Runtime
                </span>
              </Col>
              <Col lg={6}>{data.runtime}min</Col>
            </Row>
          </Container>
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
      {review?.map((review, index) => (
        <Review review={review} key={index} />
      ))}
    </Container>
  );
};

export default MovieLink;
