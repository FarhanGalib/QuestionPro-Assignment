import styles from "./../../pages/Todos.module.css";

export default function TodoItem({ todo, userName }) {
  return (
    <tr className={styles.tr}>
      <td className={`${styles.td} ${styles.idCell}`}>{todo.id}</td>

      <td className={`${styles.td} ${styles.titleCell}`}>{todo.title}</td>

      <td className={`${styles.td} ${styles.userCell}`}>
        <span className={styles.userTag}>
          {userName ?? `User ${todo.userId}`}
        </span>
      </td>

      <td className={styles.td}>
        <span
          className={`${styles.badge} ${
            todo.completed ? styles.badgeCompleted : styles.badgePending
          }`}
        >
          {todo.completed ? "Completed" : "Pending"}
        </span>
      </td>
    </tr>
  );
}
