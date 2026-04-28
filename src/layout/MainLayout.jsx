import { Link, useLocation, Outlet } from "react-router-dom";

function MainLayout() {
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    window.location.href = "/login";
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial" }}>

      {/* SIDEBAR */}
      <div style={{
        width: "220px",
        backgroundColor: "#020617",
        color: "white",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}>

        <div>
          <h2>PhishGuard</h2>

          <NavItem to="/dashboard" label="Dashboard" current={location.pathname} />
          <NavItem to="/threats" label="Threats" current={location.pathname} />
        </div>

        {/* LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          style={{
            padding: "10px",
            width: "100%",
            background: "#7f1d1d",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>

      </div>

      {/* MAIN CONTENT */}
      <div style={{
        flex: 1,
        backgroundColor: "#0f172a",
        color: "white",
        padding: "20px",
        overflowY: "auto"
      }}>
        <Outlet />
      </div>
    </div>
  );
}

/* NAV ITEM */
function NavItem({ to, label, current }) {
  const isActive = current === to;

  return (
    <Link
      to={to}
      style={{
        display: "block",
        marginTop: "15px",
        padding: "10px",
        borderRadius: "8px",
        textDecoration: "none",
        color: isActive ? "#38bdf8" : "white",
        backgroundColor: isActive ? "#1e293b" : "transparent"
      }}
    >
      {label}
    </Link>
  );
}

export default MainLayout;