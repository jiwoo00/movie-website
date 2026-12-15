import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

const fetchSearchMovies = ({ keyword, page }) => {
  return keyword
    ? api.get("/search/movie", { params: { query: keyword, page } })
    : api.get("/movie/upcoming", { params: { page } });
};

export const useSearchMovieQuery = ({ keyword, page }) => {
  return useQuery({
    queryKey: ["movie-search", keyword, page],
    queryFn: () => fetchSearchMovies({ keyword, page }),
    select: (result) => result.data,
  });
};
