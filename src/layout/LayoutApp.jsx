import { Outlet } from "react-router";
import NavBarApp from "../components/NavBarApp";
import FooterApp from "../components/FooterApp";
import FavoritesIconApp from "../components/FavoritesIconApp";

const LayoutApp = () => {
  return (
    <div className="flex flex-col justify-between min-h-screen ">
      <header>
        <NavBarApp />
      </header>
      <main className="h-full">
        <Outlet />
        <FavoritesIconApp />
      </main>
      <footer>
        <FooterApp />
      </footer>
    </div>
  );
};

export default LayoutApp;
