import { useState } from "react";

// TipBox shows or hides a study tip when the student clicks the button
function TipBox() {
  // showTip is true when the tip is open
  const [showTip, setShowTip] = useState(false);

  return (
    <div>
      <button onClick={() => setShowTip(!showTip)}>
        {showTip ? "Hide tip" : "Show a tip"}
      </button>
      {/* Show the tip only when showTip is true */}
      {showTip && (
        <p>Tip: Start the biggest task first. Do a little each day.</p>
      )}
    </div>
  );
}

export default TipBox;