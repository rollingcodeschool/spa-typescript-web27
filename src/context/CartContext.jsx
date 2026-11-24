import { createContext, useState, useEffect, useContext } from "react";
import { UserContext } from "./UserContext";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useContext(UserContext);
  const [favoritesByUser, setFavoritesByUser] = useState(() => {
    const saved = localStorage.getItem("favoritesByUser");
    return saved ? JSON.parse(saved) : [];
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

  const addCartItem = (sticker) => {
    if (!user) {
      return {
        ok: false,
        message: "Debes iniciar sesión para guardar favoritos",
      };
    }

    const item = {
      id: favoritesByUser.length + 1,
      idUser: user.id,
      idSticker: sticker.id,
      nombre: sticker.nombre,
      imagen: sticker.url,
    };
    setFavoritesByUser([...favoritesByUser, item]);

    return { ok: true, message: "Stiker agregado a favoritos" };
  };

  const deleteCartItem = (stickerId) => {
    if (!user) return { ok: false, message: "Debes iniciar sesión" };
    //    const validos = favoritesByUser.filter((item)=>item.idUser===user.id && item.idSticker!=stickerId)
    const newItems = favoritesByUser.map((item) => {
      if (item.idUser === user.id) {
        if (item.idSticker != stickerId) {
          return item;
        }
      } else {
        return item;
      }
    });

    setFavoritesByUser([...newItems]);
  };

  const deleteCart = () => {
    if (!user) {
      return {
        ok: false,
        message: "Debe iniciar sesión",
      };
    }
    const usersFavorites = favoritesByUser.filter(
      (item) => item.idUser != user.id,
    );
    setFavoritesByUser([...usersFavorites]);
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
