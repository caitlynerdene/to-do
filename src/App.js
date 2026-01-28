import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import "./App.css";

// react components --> functional component vs class component
// hook --> helps the functional component behave same as class component
// useState hook --> allow us to store data within functional component

const App = () => {
  const [tasks, setTasks] = useState(() => {
    const data = JSON.parse(localStorage.getItem("tasks"));
    return data || [];
  });
  const [taskValue, setTaskValue] = useState("");
  const [filterValue, setFilterValue] = useState("all");

  const clearTasks = () => {
    const userConfirmed = window.confirm(
      "Do you really want to delete all the tasks?",
    );

    if (userConfirmed) {
      setTasks([]);
      localStorage.removeItem("tasks");
    } else {
      alert("Deletion cancelled");
    }
  };

  const addTask = (e) => {
    e.preventDefault();

    if (taskValue === "") {
      alert("Please enter a task!");
      return;
    }

    const newTask = { id: uuidv4(), value: taskValue, status: "active" };

    setTasks((prev) => {
      const updatedTasks = [...prev, newTask];
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    });
    setTaskValue("");
  };

  const filteredTasks =
    filterValue === "all"
      ? tasks
      : tasks.filter((taskObject) => taskObject.status === filterValue);
  const handleToggle = (id) => {
    setTasks((prev) => {
      const data = prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "active" ? "completed" : "active",
            }
          : task,
      );
      localStorage.setItem("tasks", JSON.stringify(data));
      return data;
    });
  };

  const handleDelecteCompleted = () => {
    const userConfirmed = window.confirm(
      "Do you really want to delete all completed tasks?",
    );

    if (userConfirmed) {
      setTasks((prev) => {
        const data = prev.filter((task) => task.status === "active");
        localStorage.setItem("tasks", JSON.stringify(data));
        return data;
      });
    }
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => {
      const deletedTasks = prev.filter((task) => task.id !== id);
      localStorage.setItem("tasks", JSON.stringify(deletedTasks));
      return deletedTasks;
    });
  };

  const completedCount = tasks.filter(
    (task) => task.status === "completed",
  ).length;

  return (
    <div id="app-container">
      <div id="card">
        <h1>To-Do List</h1>
        <form onSubmit={addTask}>
          <div id="task-manager">
            <input
              type="text"
              maxLength={100}
              placeholder="Add a new task..."
              value={taskValue}
              onChange={(e) => setTaskValue(e.target.value)}
            />

            <button type="submit">Add</button>
            {tasks.length > 0 && <button onClick={clearTasks}>Clear</button>}
          </div>
        </form>
        <div id="filter">
          <button
            style={{
              backgroundColor: filterValue === "all" && "#3c82f6",
              color: filterValue === "all" && "#fff",
            }}
            onClick={() => setFilterValue("all")}
          >
            All
          </button>
          <button
            style={{
              backgroundColor: filterValue === "active" && "#3c82f6",
              color: filterValue === "active" && "#fff",
            }}
            onClick={() => setFilterValue("active")}
          >
            Active
          </button>
          <button
            style={{
              backgroundColor: filterValue === "completed" && "#3c82f6",
              color: filterValue === "completed" && "#fff",
            }}
            onClick={() => setFilterValue("completed")}
          >
            Completed
          </button>
        </div>

        {tasks.length === 0 && (
          <div id="no-task">No tasks yet. Add one above!</div>
        )}

        <div id="tasks">
          {filteredTasks.map((taskObject, index) => {
            return (
              <div key={index} className="task">
                <input
                  type="checkbox"
                  name=""
                  id=""
                  onChange={() => handleToggle(taskObject.id)}
                  checked={taskObject.status === "completed"}
                />

                <p
                  style={{
                    textDecoration:
                      taskObject.status === "completed" && "line-through",
                  }}
                >
                  {taskObject.value}
                </p>

                <button onClick={() => handleDeleteTask(taskObject.id)}>
                  Delete
                </button>
              </div>
            );
          })}
        </div>

        <div id="summary">
          <div>
            {tasks.length > 0 &&
              `${completedCount} / ${tasks.length} tasks completed`}
          </div>
          {completedCount > 0 && (
            <button onClick={handleDelecteCompleted}>Clear Completed</button>
          )}
        </div>
        <p id="footer-text">
          Powered by{""}
          <a href="https://pinecone.mn/" rel="noreferrer" target="_blank">
            Pinecone Academy
          </a>
        </p>
      </div>
    </div>
  );
};

export default App;
