import Link from "next/link";
import { useRouter } from "next/router";
import styles from "./NavBar.module.css";

// NavBar shows the links, the active page, and the theme button
function NavBar({ theme, setTheme }) {
  const router = useRouter();

  // This checks if a link matches the page we are on
  function isActive(path) {
    if (path === "/") {
      return router.pathname === "/";
    }
    return router.pathname.startsWith(path);
  }

  // This switches between light and dark
  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <nav className={styles.nav}>
      <span className={styles.logo}>Deadline Pile-Up Checker</span>
      <div className={styles.links}>
        <Link href="/" className={isActive("/") ? styles.active : ""}>
          Home
        </Link>
        <Link
          href="/deadlines"
          className={isActive("/deadlines") ? styles.active : ""}
        >
          Deadlines
        </Link>
        <Link href="/weeks" className={isActive("/weeks") ? styles.active : ""}>
          Weeks
        </Link>
        <button className={styles.themeButton} onClick={toggleTheme}>
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
      </div>
    </nav>
  );
}

export default NavBar;
