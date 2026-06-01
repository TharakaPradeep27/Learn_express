import db from "../config/db.js";


// ✅ Create Task (admin / manager)
export const createTask = (req, res) => {
  const { title, description, assigned_to } = req.body;

  const sql = `
    INSERT INTO tasks (title, description, assigned_to, created_by)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [title, description, assigned_to, req.user.id], (err) => {
    if (err) {
      console.log(err);
      return res.status(400).json({ message: "Database Error: Make sure the assigned User ID exists and is a number." });
    }

    res.send("Task created");
  });
};


// ✅ Get Tasks (role-based)
export const getTasks = (req, res) => {
  let sql = "";

  if (req.user.role === "admin") {
    sql = "SELECT * FROM tasks";
  } else {
    sql = "SELECT * FROM tasks WHERE assigned_to = ?";
  }

  const values = req.user.role === "admin" ? [] : [req.user.id];

  db.query(sql, values, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching tasks" });
    }

    res.json(results);
  });
};


// ✅ Update Task (status update)
export const updateTask = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const sql = "UPDATE tasks SET status = ? WHERE id = ?";

  db.query(sql, [status, id], (err) => {
    if (err) {
      return res.status(400).json({ message: "Error updating task" });
    }

    res.send("Task updated");
  });
};


// ✅ Delete Task (admin only)
export const deleteTask = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM tasks WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      return res.status(400).json({ message: "Error deleting task" });
    }

    res.send("Task deleted");
  });
};