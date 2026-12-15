import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

const fetchImdbMovies = (MOVIE_ID) => {
  return api.get(`/movie/${MOVIE_ID}/videos`);
};
export const useImdbMoviesQuery = (MOVIE_ID) => {
  return useQuery({
    queryKey: ["find-imdb", MOVIE_ID],
    queryFn: () => fetchImdbMovies(MOVIE_ID),
    enabled: !!MOVIE_ID,
    select: (result) => result.data.results,
  });
};
