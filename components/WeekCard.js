import Link from "next/link";
import Card from "./Card";

// WeekCard shows one week. It uses the parts of Card.
function WeekCard({ week, totalHours, freeHours }) {
  // True when the work is more than the free hours
  const isOverloaded = totalHours > freeHours;

  return (
    <Card variant={isOverloaded ? "danger" : "ok"}>
      <Card.Header>Week of {week}</Card.Header>
      <Card.Body>
        <p>
          Work: {totalHours} hours / Free: {freeHours} hours
        </p>
        {/* Show the warning only when the week is overloaded */}
        {isOverloaded && <p>Warning: Too much work. Start earlier!</p>}
      </Card.Body>
      <Card.Footer>
        <Link href={"/weeks/" + week}>See details</Link>
      </Card.Footer>
    </Card>
  );
}

export default WeekCard;