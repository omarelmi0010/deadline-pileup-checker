import { useState } from "react";
import styles from "./DeadlineForm.module.css";

// DeadlineForm lets the student add a new deadline
function DeadlineForm({ onAdd }) {
  // These states keep what the student types
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [hours, setHours] = useState("");

  // This runs when the student clicks the Add button
  const handleSubmit = (event) => {
    // Stop the page from reloading
    event.preventDefault();
    // Do nothing if a box is empty
    if (title.trim() === "" || dueDate === "" || hours === "") {
      return;
    }
    // Send the new deadline up to the parent
    onAdd({
      id: Date.now(),
      title: title,
      dueDate: dueDate,
      hours: Number(hours),
    });
    // Clear the boxes
    setTitle("");
    setDueDate("");
    setHours("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="Task name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className={styles.input}
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <input
        className={styles.input}
        type="number"
        min="1"
        placeholder="Hours needed"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
      />
      <button className={styles.button} type="submit">
        Add Deadline
      </button>
    </form>
  );
}

export default DeadlineForm;
