import { useRouter } from "next/router";
import { getWeekStart } from "../../helpers/weekHelpers";

// Details page for one week. The week comes from the URL.
export default function WeekDetailsPage({ deadlines, freeHours }) {
  const router = useRouter();
  // Get the week from the URL, like "2026-12-21"
  const { week } = router.query;

  // Keep only the deadlines that are in this week
  const weekDeadlines = deadlines.filter(
    (item) => getWeekStart(item.dueDate) === week
  );

  // Add up the hours
  const totalHours = weekDeadlines.reduce((sum, item) => sum + item.hours, 0);

  return (
    <div>
      <h1>Week of {week}</h1>
      <p>
        Work: {totalHours} hours / Free: {freeHours} hours
      </p>
      <ul>
        {weekDeadlines.map((item) => (
          <li key={item.id}>
            {item.title} - due {item.dueDate} - {item.hours} hours
          </li>
        ))}
      </ul>
    </div>
  );
}