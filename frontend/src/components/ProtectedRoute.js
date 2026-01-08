import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (
    role &&
    user.role?.toUpperCase().trim() !== role.toUpperCase()
  ) {
    return <Navigate to="/employees" replace />;
  }

  return children;
}

export default ProtectedRoute;
