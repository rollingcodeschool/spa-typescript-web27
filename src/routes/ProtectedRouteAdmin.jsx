import { useContext } from "react";
import { Navigate } from "react-router";
import { UserContext } from "../context/UserContext";

const ProtectedRouteAdmin = ({ children }) => {
  const { user } = useContext(UserContext);

  if (user?.rol === "admin") {
    return children;
  } else {
    return <Navigate to="/" />;
  }
};

export default ProtectedRouteAdmin;
