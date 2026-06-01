import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const userStr = localStorage.getItem("user");
  const user = userStr && userStr !== "undefined" ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) return null;

  return (
    <nav className="glass" style={{ margin: "1rem", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Link to="/dashboard" style={{ fontSize: "1.5rem", fontWeight: "bold", color: "white" }}>
        TaskFlow
      </Link>
      
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/tasks">Tasks</Link>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
            {user.name} ({user.role})
          </span>
          <button onClick={handleLogout} style={{ padding: "0.5rem 1rem", background: "rgba(239, 68, 68, 0.1)", color: "#ef4444" }}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
