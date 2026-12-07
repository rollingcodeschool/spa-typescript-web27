import { Sticker } from "../types";

interface returnData {
  ok: boolean;
  data?: Sticker[];
  message?: string;
}

//función que traiga todos los stickers para la tabla
// función para borrar un sticker
// función para actualizar un sticker
// función para crear o agregar un nuevo ssticker

const getStickers = (): returnData => {
  const store = localStorage.getItem("stickers");
  const data = store ? JSON.parse(store) : null;

  if (data) {
    return {
      ok: true,
      data,
    };
  } else {
    return {
      ok: false,
      message: "No hay datos",
    };
  }
};

//Borrar un sticker

export { getStickers };
