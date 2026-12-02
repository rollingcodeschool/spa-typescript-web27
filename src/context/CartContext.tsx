import {
  createContext,
  useState,
  useEffect,
  useContext,
  type ReactNode,
} from "react";
import { UserContext } from "./UserContext";
import type { Favorite, Result, StickerResumen } from "../types";

interface CartContextType {
  favoritesByUser: Favorite[];
  addCartItem: (sticker: StickerResumen) => Result;
  deleteCart: () => Result;
  deleteCartItem: (stickerId: number) => Result;
  count: Favorite[];
}

export const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useContext(UserContext)!;
  const [favoritesByUser, setFavoritesByUser] = useState<Favorite[]>(() => {
    const saved = localStorage.getItem("favoritesByUser");
    return saved ? (JSON.parse(saved) as Favorite[]) : [];
  });

  const count = favoritesByUser.filter((item) => item.idUser === user?.id);

  useEffect(() => {
    localStorage.setItem("favoritesByUser", JSON.stringify(favoritesByUser));
  }, [favoritesByUser]);

  //   const getFavoritesByUser = () => {
  //     if (!user) {
  //       return {
  //         ok: false,
  //         message: "Debes iniciar sesión para guardar favoritos",
  //       };
  //     }

  //     return favoritesByUser.filter((item) => item.idUser === user.id);
  //   };

  const addCartItem = (sticker: StickerResumen): Result => {
    if (!user) {
      return {
        ok: false,
        message: "Debes iniciar sesión para guardar favoritos",
      };
    }

    const item: Favorite = {
      id: favoritesByUser.length + 1,
      idUser: user.id,
      idSticker: sticker.id,
      nombre: sticker.nombre,
      imagen: sticker.url,
    };
    setFavoritesByUser([...favoritesByUser, item]);

    return { ok: true, message: "Stiker agregado a favoritos" };
  };

  const deleteCartItem = (stickerId: number): Result => {
    if (!user) return { ok: false, message: "Debes iniciar sesión" };

    setFavoritesByUser((prev) =>
      prev.filter(
        (item) => !(item.idUser === user.id && item.idSticker === stickerId),
      ),
    );

    return { ok: true, message: "Favorito eliminado" };
  };

  const deleteCart = (): Result => {
    if (!user) {
      return {
        ok: false,
        message: "Debe iniciar sesión",
      };
    }
    setFavoritesByUser((prev) => prev.filter((item) => item.idUser !== user.id));

    return { ok: true, message: "Favoritos eliminados" };
  };

  return (
    <CartContext.Provider
      value={{
        favoritesByUser,
        addCartItem,
        deleteCart,
        deleteCartItem,
        count,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
