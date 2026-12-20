import Link from "next/link";
import styles from "./WeekCard.module.css";

// WeekCard shows one week. It turns red when there is too much work.
function WeekCard({ week, totalHours, freeHours }) {
  // True when the work is more than the free hours
  const isOverloaded = totalHours > freeHours;

  return (
    <div className={isOverloaded ? styles.overloaded : styles.ok}>
      <h3>Week of {week}</h3>
      <p>
        Work: {totalHours} hours / Free: {freeHours} hours
      </p>
      {/* Show the warning only when the week is overloaded */}
      {isOverloaded && <p>Warning: Too much work. Start earlier!</p>}
      <Link href={"/weeks/" + week}>See details</Link>
    </div>
  );
}

export default WeekCard;