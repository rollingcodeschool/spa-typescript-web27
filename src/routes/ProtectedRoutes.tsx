import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router";
import { UserContext } from "../context/UserContext";

interface Props {
  children: ReactNode;
}

const ProtectedRoutes = ({ children }: Props) => {
  const { user } = useContext(UserContext)!;

  if (user) {
    return children;
  } else {
    return <Navigate to="/login" />;
  }
};

export default ProtectedRoutes;
