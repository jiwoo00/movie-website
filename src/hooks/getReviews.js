import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

const fetchReviewMovies = (MOVIE_ID) => {
  return api.get(`/movie/${MOVIE_ID}/reviews`);
};
export const useReviewQuery = (MOVIE_ID) => {
  return useQuery({
    queryKey: ["find-review", MOVIE_ID],
    queryFn: () => fetchReviewMovies(MOVIE_ID),
    enabled: !!MOVIE_ID,
    select: (result) => result.data.results,
  });
};
