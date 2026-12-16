import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

const SEARCH_LANGUAGE = "ko-KR";

const fetchSearchMovies = ({ keyword, page }) => {
  return keyword
    ? api.get("/search/movie", {
        params: { query: keyword, page, language: SEARCH_LANGUAGE },
      })
    : api.get("/movie/upcoming", { params: { page } });
};

export const useSearchMovieQuery = ({ keyword, page }) => {
  const normalizedKeyword = keyword?.trim() ?? "";

  return useQuery({
    queryKey: ["movie-search", normalizedKeyword, page],
    queryFn: () => fetchSearchMovies({ keyword: normalizedKeyword, page }),
    select: (result) => result.data,
  });
};
