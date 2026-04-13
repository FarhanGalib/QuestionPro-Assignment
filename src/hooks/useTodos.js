import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "../services/api";

export const useTodos = () => {
  return useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });
};
