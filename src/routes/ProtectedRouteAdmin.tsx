import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router";
import { UserContext } from "../context/UserContext";

interface Props {
  children: ReactNode;
}

const ProtectedRouteAdmin = ({ children }: Props) => {
  const { user } = useContext(UserContext)!;

  if (user?.rol === "admin") {
    return children;
  } else {
    return <Navigate to="/" />;
  }
};

export default ProtectedRouteAdmin;
