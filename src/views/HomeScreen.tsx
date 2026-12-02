import { useState, useEffect } from "react";
import ImgStickerApp from "../components/ImgStickerApp";
import { stickersNerd } from "../data/stickers";
import ModalStickerInfoApp from "../components/ModalStickerInfoApp";
import type { Sticker } from "../types";

const HomeScreen = () => {
  const [stickers] = useState<Sticker[]>(() => {
    const guardados = localStorage.getItem("stickers");
    return guardados ? (JSON.parse(guardados) as Sticker[]) : stickersNerd;
  });
  const [inputValue, setInputValue] = useState("");
  const [idSticker, setIdSticker] = useState<number | null>(null);

  // Si es la primera visita, dejamos la lista inicial en localStorage.
  useEffect(() => {
    if (!localStorage.getItem("stickers")) {
      localStorage.setItem("stickers", JSON.stringify(stickersNerd));
    }
  }, []);

  //Buscador
  const resultado = stickers.filter((sticker) =>
    sticker.nombre.toLowerCase().includes(inputValue.toLowerCase()),
  );

  const stickerSeleccionado = stickers.find((item) => item.id === idSticker);

  return (
    <div className="mx-auto md:w-1/2 pt-8 text-center mb-8 px-2">
      <h1 className="text-4xl font-bold">Stickers Nerds</h1>
      <section className="mt-5">
        <form>
          <input
            className="border-2 rounded-2xl p-2 w-full"
            type="text"
            placeholder="Buscar sticker"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </form>
      </section>
      <section className="mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {resultado.map((sticker) => (
            <ImgStickerApp
              key={sticker.id}
              sticker={sticker}
              guardarSticker={setIdSticker}
            />
          ))}
        </div>
      </section>
      {stickerSeleccionado && (
        <div
          id="modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/60"
        >
          <ModalStickerInfoApp
            sticker={stickerSeleccionado}
            setIdSticker={setIdSticker}
          />
        </div>
      )}
    </div>
  );
};

export default HomeScreen;
