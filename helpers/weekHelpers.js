// Find the Monday of the week for a date like "2026-12-21"
export function getWeekStart(dateString) {
  const date = new Date(dateString + "T00:00:00");
  // 0 is Sunday, 1 is Monday, and so on
  const day = date.getDay();
  // Count how many days we go back to reach Monday
  const daysBack = day === 0 ? 6 : day - 1;
  date.setDate(date.getDate() - daysBack);

  // Turn the date back into text like "2026-12-21"
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const dayOfMonth = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + dayOfMonth;
}

// Add up the hours for each week
// Result looks like: [{ week: "2026-12-21", totalHours: 8 }]
export function groupByWeek(deadlines) {
  const totals = {};

  deadlines.forEach((item) => {
    const week = getWeekStart(item.dueDate);
    totals[week] = (totals[week] || 0) + item.hours;
  });

  // Sort the weeks from oldest to newest
  return Object.keys(totals)
    .sort()
    .map((week) => ({ week: week, totalHours: totals[week] }));
}
