import Link from "next/link";
import styles from "./NavBar.module.css";

// NavBar shows the links to move between pages
function NavBar() {
  return (
    <nav className={styles.nav}>
      {/* The name of the app */}
      <span className={styles.logo}>Deadline Pile-Up Checker</span>
      {/* Links to the main pages */}
      <div className={styles.links}>
        <Link href="/">Home</Link>
        <Link href="/deadlines">Deadlines</Link>
        <Link href="/weeks">Weeks</Link>
      </div>
    </nav>
  );
}

export default NavBar;