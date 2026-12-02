import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const FavoritesIconApp = () => {
  const { count } = useContext(CartContext)!;

  console.log(count);

  return (
    <div className="fixed bottom-4 right-4 rounded-4xl bg-violet-400 h-14 w-14 flex justify-center items-center">
      {count.length}
    </div>
  );
};

export default FavoritesIconApp;
