import { useState } from "react";
import { useSearchMovieQuery } from "../../hooks/useSearchMovie";
import { useSearchParams } from "react-router-dom";
import MovieCard from "../Homepage/components/MovieCard/MovieCard";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Pagination,
} from "react-bootstrap";
import "./MoviePage.style.css";

const MoviePage = () => {
  const [query] = useSearchParams();
  const [minRating, setMinRating] = useState(0);
  const [pagination, setPagination] = useState({ keyword: null, page: 1 });
  const keyword = query.get("q");
  const currentPage =
    pagination.keyword === keyword ? pagination.page : 1;
  const { data, isLoading, isError, error } = useSearchMovieQuery({
    keyword,
    page: currentPage,
  });
  const filteredMovies =
    data?.results?.filter(
      (movie) => Number(movie.vote_average) >= minRating,
    ) ?? [];
  const totalPages = Math.min(data?.total_pages ?? 1, 500);
  const firstVisiblePage = Math.max(
    1,
    Math.min(currentPage - 2, totalPages - 4),
  );
  const visiblePages = Array.from(
    { length: Math.min(5, totalPages) },
    (_, index) => firstVisiblePage + index,
  );
  const ratingOptions = [0, 7, 8, 9];
  const goToPage = (page) => {
    setPagination({ keyword, page });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Container className="movie-page">
      <Row className="g-4">
        <Col lg={3}>
          <aside className="filter-panel">
            <div className="filter-heading">
              <span className="filter-eyebrow">DISCOVER</span>
              <h2>Find your movie</h2>
              <p>Fine-tune the results by minimum audience rating.</p>
            </div>

            <Form.Group className="rating-control">
              <div className="rating-label-row">
                <Form.Label htmlFor="rating-filter">Minimum rating</Form.Label>
                <span className="rating-value">{minRating.toFixed(1)}</span>
              </div>
              <Form.Range
                id="rating-filter"
                min={0}
                max={10}
                step={0.1}
                value={minRating}
                onChange={(event) => setMinRating(Number(event.target.value))}
              />
              <div className="range-labels" aria-hidden="true">
                <span>Any</span>
                <span>10</span>
              </div>
            </Form.Group>

            <div className="quick-ratings">
              <span>Quick select</span>
              <div>
                {ratingOptions.map((rating) => (
                  <button
                    type="button"
                    key={rating}
                    className={minRating === rating ? "active" : ""}
                    onClick={() => setMinRating(rating)}
                  >
                    {rating === 0 ? "Any" : `${rating}+`}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-summary">
              <div>
                <strong>{filteredMovies.length}</strong>
                <span>movies found</span>
              </div>
              {minRating > 0 && (
                <Button
                  variant="link"
                  className="reset-filter"
                  onClick={() => setMinRating(0)}
                >
                  Reset
                </Button>
              )}
            </div>
          </aside>
        </Col>
        <Col lg={9}>
          <div className="results-heading">
            <div>
              <span>CURATED RESULTS</span>
              <h1>{keyword ? `Results for "${keyword}"` : "Now trending"}</h1>
            </div>
            <span className="result-badge">{filteredMovies.length} titles</span>
          </div>
          <Row>
            {isLoading && <p>Loading movies...</p>}
            {isError && <p>Unable to load movies: {error.message}</p>}
            {!isLoading &&
              !isError &&
              filteredMovies.map((movie) => (
                <Col md={6} xl={4} key={movie.id} className="movie-column">
                  <MovieCard movie={movie} />
                </Col>
              ))}
            {!isLoading && !isError && filteredMovies.length === 0 && (
              <p>No movies match this rating.</p>
            )}
          </Row>
          {!isLoading && !isError && totalPages > 1 && (
            <Pagination className="movie-pagination">
              <Pagination.Prev
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
              />
              {visiblePages.map((page) => (
                <Pagination.Item
                  key={page}
                  active={page === currentPage}
                  onClick={() => goToPage(page)}
                >
                  {page}
                </Pagination.Item>
              ))}
              <Pagination.Next
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
              />
            </Pagination>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default MoviePage;
