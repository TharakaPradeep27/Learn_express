import { Link, Navigate } from "react-router-dom";

function Dashboard() {
  const userStr = localStorage.getItem("user");
  const user = userStr && userStr !== "undefined" ? JSON.parse(userStr) : null;

  if (!user) return <Navigate to="/" />;

  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <header className="animate-fade-in" style={{ marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>Welcome back, {user.name}!</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem" }}>
          Here's what's happening with your projects today.
        </p>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
        <div className="glass animate-fade-in" style={{ padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <h3 style={{ color: "var(--primary)", marginBottom: "1rem" }}>My Tasks</h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
              View and manage all tasks assigned to you or created by you.
            </p>
          </div>
          <Link to="/tasks">
            <button style={{ width: "100%" }}>Go to Tasks</button>
          </Link>
        </div>

        <div className="glass animate-fade-in" style={{ padding: "2rem", borderLeft: "4px solid var(--accent)" }}>
          <h3 style={{ color: "var(--accent)", marginBottom: "1rem" }}>Role Access</h3>
          <p style={{ color: "var(--text-secondary)" }}>
            Your current role is <strong>{user.role}</strong>.
            {user.role === "admin" && " You have full administrative control over all tasks and users."}
            {user.role === "manager" && " You can create and assign tasks to other users."}
            {user.role === "user" && " You can view and update the status of tasks assigned to you."}
          </p>
        </div>

        <div className="glass animate-fade-in" style={{ padding: "2rem" }}>
          <h3 style={{ marginBottom: "1rem" }}>Quick Stats</h3>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
            <span>Active Tasks</span>
            <span style={{ fontWeight: "bold" }}>-</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
            <span>Completed</span>
            <span style={{ fontWeight: "bold" }}>-</span>
          </div>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "1rem" }}>
            Connect to backend for live stats
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;