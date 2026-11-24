import { createContext, useState } from "react";

export const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const logIn = (correo, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || null;
    if (!users) {
      return { ok: false, message: "No hay datos de usuarios en la BD" };
    }
    const findUser = users.find(
      (user) => user.correo === correo && user.password === password,
    );

    if (!findUser) {
      return { ok: false, message: "❌correo o contraseña incorrectos" };
    } else {
      const { correo, rol, id } = findUser;
      setUser({ correo, rol, id });
      return { ok: true, message: "✅Login OK!" };
    }
  };

  const logOut = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, logIn, logOut }}>
      {children}
    </UserContext.Provider>
  );
};
