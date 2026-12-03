
import React from "react";

function ReactMemo({ count }) {
  console.log("ReactMemo component rendered");

  return (
    <div>
      <h2>React.memo Example</h2>
      <p>Current Counter Value: {count}</p>
    </div>
  );
}

export default React.memo(ReactMemo);