import styles from "./Card.module.css";

// Card is the main box. The small parts below attach to it.
function Card({ children, variant }) {
  // variant is "danger" for a red card. Any other value gives a green card.
  const className = variant === "danger" ? styles.danger : styles.card;
  return <div className={className}>{children}</div>;
}

// The top part of the card
function Header({ children }) {
  return <h3 className={styles.header}>{children}</h3>;
}

// The middle part of the card
function Body({ children }) {
  return <div className={styles.body}>{children}</div>;
}

// The bottom part of the card
function Footer({ children }) {
  return <div className={styles.footer}>{children}</div>;
}

// Attach the parts to Card. This makes it a compound component.
Card.Header = Header;
Card.Body = Body;
Card.Footer = Footer;

export default Card;