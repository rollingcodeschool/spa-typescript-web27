import { Route, Routes } from "react-router";
import LayoutApp from "../layout/LayoutApp";
import HomeScreen from "../views/HomeScreen";
import AboutScreen from "../views/AboutScreen";
import ErrorScreen from "../views/ErrorScreen";
import AdminScreen from "../views/AdminScreen";
import ProtectedRouteAdmin from "./ProtectedRouteAdmin";

const PrimaryRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LayoutApp />}>
        <Route index element={<HomeScreen />} />
        <Route path="about" element={<AboutScreen />} />
        <Route path="*" element={<ErrorScreen />} />
        <Route
          path="admin"
          element={
            <ProtectedRouteAdmin>
              <AdminScreen />
            </ProtectedRouteAdmin>
          }
        />
      </Route>
    </Routes>
  );
};

export default PrimaryRoutes;
