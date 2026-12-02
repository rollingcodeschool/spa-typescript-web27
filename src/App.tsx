import { BrowserRouter, Routes, Route } from "react-router";

import PrimaryRoutes from "./routes/PrimaryRoutes";
import LoginScreen from "./views/LoginScreen";
import ProtectedRoutes from "./routes/ProtectedRoutes";

const App = () => {
  return (
    <BrowserRouter>
      {/* <NavBarApp /> */}
      <Routes>
        <Route
          path="/*"
          element={
            <ProtectedRoutes>
              <PrimaryRoutes />
            </ProtectedRoutes>
          }
        />
        <Route path="login" element={<LoginScreen />} />
      </Routes>
      {/* <FooterApp /> */}
    </BrowserRouter>
  );
};

export default App;
