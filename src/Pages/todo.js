import { useState } from "react";
import DefaultTitle from "../Components/MyTitle/title";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const [errors, setErrors] = useState({
    errTask: "",
  });

  const addTask = () => {
    if (newTask.trim() === "") {
      setErrors({ ...errors, errTask: "Task is required" });
      return;
    }

    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
    setErrors({ ...errors, errTask: "" });
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask();
  };

  return (
    <div className="container mt-5">
      <DefaultTitle myTitle="Todo List" />

      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Add New Task</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="input-group mb-3">
                  <input
                    type="text"
                    className={`form-control ${errors.errTask ? "is-invalid" : ""}`}
                    placeholder="Enter new task"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary">
                    Add
                  </button>
                </div>
                {errors.errTask && <p className="text-danger mb-0">{errors.errTask}</p>}
              </form>
            </div>
          </div>

          <div className="card mt-3">
            <div className="card-header">
              <h5 className="mb-0">Tasks List</h5>
            </div>
            <div className="card-body">
              <ul className="list-group list-group-flush">
                {tasks.length > 0 ? (
                  tasks.map((task) => (
                    <li
                      key={task.id}
                      className="list-group-item d-flex justify-content-between align-items-center"
                    >
                      <span className={task.completed ? "text-decoration-line-through text-muted" : ""}>
                        {task.text}
                      </span>
                      <div>
                        <button
                          className="btn btn-success btn-sm me-2"
                          onClick={() => toggleComplete(task.id)}
                        >
                          {task.completed ? "Undo" : "Complete"}
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteTask(task.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))
                ) : (
                  <li className="list-group-item text-center text-muted">
                    No tasks yet
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Todo;