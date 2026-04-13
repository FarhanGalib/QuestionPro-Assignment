import styles from "../../pages/Todos.module.css";

export default function TodoFilters({
  users,
  selectedUser,
  setSelectedUser,
  selectedStatus,
  setSelectedStatus,
  search,
  setSearch,
}) {
  return (
    <div className={styles.filters}>
      <input
        className={styles.searchInput}
        type="text"
        placeholder="Search todos…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className={styles.select}
        value={selectedUser}
        onChange={(e) => setSelectedUser(e.target.value)}
      >
        <option value="">All Users</option>
        {users.map((u) => (
          <option key={u.id} value={String(u.id)}>
            {u.name}
          </option>
        ))}
      </select>

      <div className={styles.statusTabs}>
        {["", "completed", "pending"].map((s) => (
          <button
            key={s}
            className={`${styles.statusTab} ${
              selectedStatus === s ? styles.statusTabActive : ""
            }`}
            onClick={() => setSelectedStatus(s)}
          >
            {s === "" ? "All" : s === "completed" ? "Completed" : "Pending"}
          </button>
        ))}
      </div>
    </div>
  );
}
