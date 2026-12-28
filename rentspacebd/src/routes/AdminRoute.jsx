import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Loader from "../components/ui/Loader";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  if (user && user.role === "admin") {
    return children;
  }

  return <Navigate to="/" replace />;
};

export default AdminRoute;
