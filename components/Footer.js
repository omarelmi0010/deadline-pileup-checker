import styles from "./Footer.module.css";

// Footer shows a short message at the bottom of every page
function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Deadline Pile-Up Checker - CPAN-144 Project</p>
    </footer>
  );
}

export default Footer;