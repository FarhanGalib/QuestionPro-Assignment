import { useQuery, useQueryClient } from "@tanstack/react-query";

const QUERY_KEY = ["todo-filters"];

const defaults = {
  selectedUser: "",
  selectedStatus: "",
  search: "",
  page: 1,
};

export function useTodoFilters() {
  const queryClient = useQueryClient();

  const { data: filters = defaults } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => defaults,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  function update(patch) {
    queryClient.setQueryData(QUERY_KEY, (old = defaults) => ({
      ...old,
      ...patch,
    }));
  }

  return {
    ...filters,
    setSelectedUser: (selectedUser) => update({ selectedUser, page: 1 }),

    setSelectedStatus: (selectedStatus) => update({ selectedStatus, page: 1 }),

    setSearch: (search) => update({ search, page: 1 }),

    setPage: (page) => update({ page }),

    reset: () => queryClient.setQueryData(QUERY_KEY, defaults),
  };
}
