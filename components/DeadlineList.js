import styles from "./DeadlineList.module.css";

// DeadlineList shows all deadlines. Each one has a Remove button.
function DeadlineList({ deadlines, onRemove }) {
  // If the list is empty, show a message
  if (deadlines.length === 0) {
    return <p>No deadlines yet. Add one above.</p>;
  }

  return (
    <ul className={styles.list}>
      {deadlines.map((item) => (
        <li className={styles.item} key={item.id}>
          <span>
            {item.title} - due {item.dueDate} - {item.hours} hours
          </span>
          <button
            className={styles.removeButton}
            onClick={() => onRemove(item.id)}
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}

export default DeadlineList;