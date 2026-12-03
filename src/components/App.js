import React, { useState, useEffect } from "react";
import UseMemo from "./usememo";
import ReactMemo from "./reactmemo";

function App() {
    const [todos, setTodos] = useState([]);
    const [count, setCount] = useState(0);
    const [task, setTask] = useState("");
    const [error, setError] = useState("");

    useEffect(()=>{
        console.log("Todo list updated: ", todos);
    },[todos]);

    const addTodo = () => {
        setTodos((prevTodos) => [...prevTodos, "New todo"]);
    };

    const increment = () => {
        setCount((prevCount) => prevCount + 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (task.trim().length <= 5) {
            setError("Task must be more than 5 characters");
            return;
        }

       setTodos((prevTodos) => [...prevTodos, task.trim()]);
    setTask("");
    setError("");
  };

  return (
    <div className="container">
      <h1>React Memoization Todo App</h1>

      <section>
        <h2>Counter: {count}</h2>
        <button onClick={increment} id="increment">
          Increment
        </button>
      </section>

      <section>
        <h2>Todo List</h2>

        <button onClick={addTodo} id="add-todo">
          Add Todo
        </button>

        <ul>
          {todos.map((todo, index) => (
            <li key={index}>{todo}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Add Custom Task</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter your task"
            id="task-input"
          />

          <button type="submit" id="submit">
            Submit
          </button>
        </form>

        {error && <p className="error">{error}</p>}
      </section>

      <section>
        <UseMemo todos={todos} />
      </section>

      <section>
        <ReactMemo count={count} />
      </section>
    </div>
  );
}

export default App;
