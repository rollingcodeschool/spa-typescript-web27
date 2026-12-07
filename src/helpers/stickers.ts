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
const deleteSticker = (id: number) => {
  const store = localStorage.getItem("stickers");
  const data = store ? JSON.parse(store) : null;

  //validar si tenemos datos
  if (data) {
    const newData: Sticker[] = data.filter((item: Sticker) => item.id != id);
    localStorage.setItem("stickers", JSON.stringify(newData));

    return {
      ok: true,
      message: "Sticker eliminado",
    };
    //buscar el index o posición del essticker con su id
    // const index=data.findIndex((item)=>item.id===id)
    //usar esse index en el splice
    // data.splice(index, 1)
  }
};

export { getStickers, deleteSticker };
