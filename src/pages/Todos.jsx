import { useMemo } from "react";
import { useTodos } from "../hooks/useTodos";
import { useUsers } from "../hooks/useUsers";

import { useTodoFilters } from "../hooks/useTodoFIlters";
import TodoItem from "../components/TodoItem/TodoItem";
import TodoFilters from "../components/TodoFilters/TodoFilters";
import Pagination from "../components/Pagination/Pagination";

import styles from "./Todos.module.css";

const PAGE_SIZE = 10;

export default function Todos() {
  const {
    data: todos = [],
    isLoading: todosLoading,
    isError: todosError,
    error: todosErrorMsg,
  } = useTodos();

  const { data: users = [], isLoading: usersLoading } = useUsers();

  const {
    selectedUser,
    setSelectedUser,
    selectedStatus,
    setSelectedStatus,
    search,
    setSearch,
    page,
    setPage,
    reset,
  } = useTodoFilters();

  const isLoading = todosLoading || usersLoading;

  // userId → name
  const userMap = useMemo(() => {
    return Object.fromEntries(users.map((u) => [u.id, u.name]));
  }, [users]);

  // filtering
  const filtered = useMemo(() => {
    return todos.filter((todo) => {
      if (selectedUser && String(todo.userId) !== selectedUser) return false;
      if (selectedStatus === "completed" && !todo.completed) return false;
      if (selectedStatus === "pending" && todo.completed) return false;
      if (search && !todo.title.toLowerCase().includes(search.toLowerCase()))
        return false;
      return true;
    });
  }, [todos, selectedUser, selectedStatus, search]);

  // pagination
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const hasFilters = selectedUser || selectedStatus || search;

  // loading
  if (isLoading) {
    return (
      <div className={styles.center}>
        <div className={styles.spinner} />
        <p className={styles.loadingText}>Fetching todos…</p>
      </div>
    );
  }

  // error
  if (todosError) {
    return (
      <div className={styles.center}>
        <p className={styles.errorText}>
          ⚠ {todosErrorMsg?.message ?? "Something went wrong"}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Todo List</h1>
          <p className={styles.subtitle}>
            {filtered.length} of {todos.length} tasks
          </p>
        </div>

        {hasFilters && (
          <button className={styles.resetBtn} onClick={reset}>
            Clear filters
          </button>
        )}
      </div>

      {/* Filters */}
      <TodoFilters
        users={users}
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        search={search}
        setSearch={setSearch}
      />

      {/* Table */}
      {paginated.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>◎</span>
          <p>No todos match your filters</p>
        </div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>#</th>
                <th className={styles.th}>Title</th>
                <th className={styles.th}>User</th>
                <th className={styles.th}>Status</th>
              </tr>
            </thead>

            <tbody>
              {paginated.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  userName={userMap[todo.userId]}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}
