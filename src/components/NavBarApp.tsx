import { NavLink, Link } from "react-router";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

interface MenuItem {
  id: number;
  path: string;
  text: string;
}

const NavBarApp = () => {
  const { user } = useContext(UserContext)!;
  const itemsMenu: MenuItem[] = [
    {
      id: 1,
      path: "/",
      text: "Inicio",
    },
    {
      id: 2,
      path: "about",
      text: "Sobre nosotros",
    },
    {
      id: 3,
      path: "/login",
      text: "Cerrar sesión",
    },
  ];

  return (
    <nav className="w-full flex justify-between px-10 py-5 items-center bg-indigo-600 text-white">
      <div className="font-semibold">
        <Link to="/">
          <span>Stickers Nerds</span>
        </Link>
      </div>
      <ul className="flex gap-4 ">
        {itemsMenu.map((item) => (
          <li key={item.id}>
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "text-slate-50 font-semibold underline"
                  : " text-white"
              }
              to={item.path}
            >
              {item.text}
            </NavLink>
          </li>
        ))}
        {user?.rol === "admin" && (
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "text-slate-50 font-semibold underline"
                  : " text-white"
              }
              to="/admin"
            >
              Admin⚙️
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default NavBarApp;
