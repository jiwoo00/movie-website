import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

const fetchByIdMovies = (movie_id) => {
  return api.get(`/movie/${movie_id}`);
};
export const useByIdQuery = (movie_id) => {
  return useQuery({
    queryKey: ["find-by-id", movie_id],
    queryFn: () => fetchByIdMovies(movie_id),
    select: (result) => result.data,
  });
};
