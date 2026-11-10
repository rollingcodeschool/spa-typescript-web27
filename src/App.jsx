import { BrowserRouter, Routes, Route } from "react-router";
import HomeScreen from "./views/HomeScreen";
import AboutScreen from "./views/AboutScreen";
import ErrorScreen from "./views/ErrorScreen";
// import NavBarApp from "./components/NavBarApp";
// import FooterApp from "./components/FooterApp";
import LayoutApp from "./layout/LayoutApp";

const App = () => {
  return (
    <BrowserRouter>
      {/* <NavBarApp /> */}
      <Routes>
        <Route path="/" element={<LayoutApp />}>
          <Route index element={<HomeScreen />} />
          <Route path="about" element={<AboutScreen />} />
          <Route path="*" element={<ErrorScreen />} />
        </Route>
      </Routes>
      {/* <FooterApp /> */}
    </BrowserRouter>
  );
};

export default App;
