import styles from "./Layout.module.css";
import { Outlet, NavLink } from "react-router";

export default function Layout() {
  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.logo}>FARHAN GALIB</span>
          <nav className={styles.nav}>
            <NavLink
              to="/todos"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              Todo List
            </NavLink>
            <NavLink
              to="/form-builder"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              Form Builder
            </NavLink>
            <NavLink
              to="/form-preview"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              Form Preview
            </NavLink>
          </nav>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
