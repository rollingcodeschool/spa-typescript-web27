import { createContext, useState, type ReactNode } from "react";
import type { Result, User, UserRecord } from "../types";

interface UserContextType {
  user: User | null;
  logIn: (correo: string, password: string) => Result;
  logOut: () => void;
}

export const UserContext = createContext<UserContextType | null>(null);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const logIn = (correo: string, password: string): Result => {
    const guardados = localStorage.getItem("users");
    const users: UserRecord[] = guardados
      ? (JSON.parse(guardados) as UserRecord[])
      : [];

    if (users.length === 0) {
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
