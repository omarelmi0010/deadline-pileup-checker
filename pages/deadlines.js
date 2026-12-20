import DeadlineForm from "../components/DeadlineForm";
import DeadlineList from "../components/DeadlineList";

// Deadlines page. The list comes from _app.js as props.
export default function DeadlinesPage({ deadlines, setDeadlines }) {
  // Add a new deadline to the list
  const addDeadline = (newDeadline) => {
    setDeadlines([...deadlines, newDeadline]);
  };

  // Remove a deadline by its id
  const removeDeadline = (id) => {
    setDeadlines(deadlines.filter((item) => item.id !== id));
  };

  return (
    <div>
      <h1>Deadlines</h1>
      <DeadlineForm onAdd={addDeadline} />
      <DeadlineList deadlines={deadlines} onRemove={removeDeadline} />
    </div>
  );
}