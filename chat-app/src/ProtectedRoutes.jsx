import { Navigate } from "react-router";
import { useAuth } from "./context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { auth, loading } = useAuth();

  if (loading) return <div>Loading...</div>; 

  if (!auth.token) return <Navigate to="/" />; 

  return children;
};

export default ProtectedRoute;
