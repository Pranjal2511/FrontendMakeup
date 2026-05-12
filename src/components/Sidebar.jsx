import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from '../context/useTheme';

const navItems = [
  { to: "/", icon: "📊", label: "Dashboard" },
  { to: "/events", icon: "🎉", label: "Events" },
  { to: "/participants", icon: "👥", label: "Participants" },
  { to: "/analytics", icon: "📈", label: "Analytics" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h1>
          Event<span>Manager</span>
        </h1>
        <p>Management Suite</p>
      </div>
      <nav>
        {navItems.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            <span className="nav-icon">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <span className="user-icon">👤</span>
          <div className="user-info">
            <p className="user-name">{user?.name || "User"}</p>
            <p className="user-email">
              {user?.userId || user?.email || "admin"}
            </p>
          </div>
        </div>
        <button
          className="btn btn-ghost"
          onClick={toggleTheme}
          style={{ width: "100%", justifyContent: "center", marginBottom: 10 }}
        >
          {theme === "dark" ? "☀ Light mode" : "🌙 Dark mode"}
        </button>
        <button
          className="btn btn-ghost"
          onClick={handleLogout}
          style={{ width: "100%", justifyContent: "center", marginTop: 4 }}
        >
          ➜ Logout
        </button>
      </div>
    </aside>
  );
}
