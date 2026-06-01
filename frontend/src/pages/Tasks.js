import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import API from "../services/api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const userStr = localStorage.getItem("user");
  const user = userStr && userStr !== "undefined" ? JSON.parse(userStr) : null;

  // 🔄 Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ➕ Create task
  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      await API.post("/tasks", {
        title,
        description,
        assigned_to: assignedTo
      });

      fetchTasks(); // refresh list
    } catch (err) {
      alert(err.response?.data?.message || "Error creating task");
    }
  };

  // 🔄 Update status
  const updateStatus = async (id, status) => {
    try {
      await API.put(`/tasks/${id}`, { status });
      fetchTasks();
    } catch (err) {
      alert("Error updating");
    }
  };

  // ❌ Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      alert("Error deleting");
    }
  };

  if (!user) return <Navigate to="/" />;

  return (
    <div>
      <h2>Tasks</h2>

      {/* ✅ Create Task Form (only admin/manager) */}
      {(user.role === "admin" || user.role === "manager") && (
        <form onSubmit={handleCreate}>
          <input
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            placeholder="Description"
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            placeholder="Assign to (user id)"
            onChange={(e) => setAssignedTo(e.target.value)}
          />
          <button>Create Task</button>
        </form>
      )}

      <hr />

      {/* 📋 Task List */}
      {tasks.map((task) => (
        <div key={task.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h4>{task.title}</h4>
          <p>{task.description}</p>
          <p>Status: {task.status}</p>

          {/* 🔄 Update status */}
          <select
            value={task.status}
            onChange={(e) => updateStatus(task.id, e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>

          {/* ❌ Delete (admin only) */}
          {user.role === "admin" && (
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Tasks;
