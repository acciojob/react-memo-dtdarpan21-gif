

import React, { useMemo } from "react";

function UseMemo({ todos }) {
  const totalCharacters = useMemo(() => {
    console.log("Calculating total characters...");

    return todos.reduce((total, todo) => {
      return total + todo.length;
    }, 0);
  }, [todos]);

  return (
    <div>
      <h2>useMemo Example</h2>
      <p>Total Tasks: {todos.length}</p>
      <p>Total Characters: {totalCharacters}</p>
    </div>
  );
}

export default UseMemo;