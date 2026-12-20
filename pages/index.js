import dynamic from "next/dynamic";

// Lazy loading: TipBox is loaded later, not with the first page code
const TipBox = dynamic(() => import("../components/TipBox"), {
  loading: () => <p>Loading...</p>,
});

// Home page: a welcome message and a short summary
export default function Home({ deadlines }) {
  // Add up the hours from all the deadlines
  const totalHours = deadlines.reduce((sum, item) => sum + item.hours, 0);

  return (
    <div>
      <h1>Deadline Pile-Up Checker</h1>
      <p>See when your deadlines pile up in the same week.</p>
      <p>
        You have {deadlines.length} deadlines and {totalHours} hours of work.
      </p>
      <TipBox />
    </div>
  );
}
