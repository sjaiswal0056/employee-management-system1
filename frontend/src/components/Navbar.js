import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  // Hide navbar if not logged in
  if (!user) return null;

  const logout = () => {
    localStorage.clear();   // ✅ clear auth data
    navigate("/");
  };

  return (
    <div style={styles.navbar}>
      <h3>Employee Management System</h3>

      <div>
        <span style={styles.user}>
          {user.username} ({user.role})
        </span>

        <Link to="/employees" style={styles.link}>
          Employees
        </Link>

        {/* ADMIN ONLY */}
        {user.role === "ADMIN" && (
          <Link to="/add-employee" style={styles.link}>
            Add Employee
          </Link>
        )}

        <button onClick={logout} style={styles.btn}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    backgroundColor: "#1976d2",
    padding: "12px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white"
  },
  link: {
    color: "white",
    marginRight: "15px",
    textDecoration: "none"
  },
  btn: {
    background: "white",
    color: "#1976d2",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer"
  },
  user: {
    marginRight: "15px",
    fontWeight: "bold"
  }
};

export default Navbar;
