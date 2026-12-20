import WeekCard from "../../components/WeekCard";
import { groupByWeek } from "../../helpers/weekHelpers";

// Weeks page. It shows the total hours for each week.
export default function WeeksPage({ deadlines, freeHours, setFreeHours }) {
  const weeks = groupByWeek(deadlines);

  return (
    <div>
      <h1>Weeks</h1>
      <label>
        Free hours each week:{" "}
        <input
          type="number"
          min="1"
          value={freeHours}
          onChange={(e) => setFreeHours(Number(e.target.value))}
        />
      </label>

      {/* Show a message if there are no deadlines */}
      {weeks.length === 0 && (
        <p>No deadlines yet. Add some on the Deadlines page.</p>
      )}

      {weeks.map((item) => (
        <WeekCard
          key={item.week}
          week={item.week}
          totalHours={item.totalHours}
          freeHours={freeHours}
        />
      ))}
    </div>
  );
}