// DeadlineList shows all deadlines. Each one has a Remove button.
function DeadlineList({ deadlines, onRemove }) {
  // If the list is empty, show a message
  if (deadlines.length === 0) {
    return <p>No deadlines yet. Add one above.</p>;
  }

  return (
    <ul>
      {deadlines.map((item) => (
        <li key={item.id}>
          <span>
            {item.title} - due {item.dueDate} - {item.hours} hours
          </span>
          <button onClick={() => onRemove(item.id)}>Remove</button>
        </li>
      ))}
    </ul>
  );
}

export default DeadlineList;