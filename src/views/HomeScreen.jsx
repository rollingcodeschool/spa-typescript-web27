import { useState } from "react";
import ImgStickerApp from "../components/ImgStickerApp";
import { stickersNerd } from "../data/stickers";
import { useEffect } from "react";
import ModalStickerInfoApp from "../components/ModalStickerInfoApp";

const HomeScreen = () => {
  const [stickers, setStickers] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [idSticker, setIdSticker] = useState(null);

  useEffect(() => {
    cargaInicial();
  }, []);

  function cargaInicial() {
    if (!JSON.parse(localStorage.getItem("stickers"))) {
      localStorage.setItem("stickers", JSON.stringify(stickersNerd));
    }
    setStickers(JSON.parse(localStorage.getItem("stickers")));
  }

  //Buscador
  const resultado = stickers.filter((sticker) =>
    sticker.nombre.toLowerCase().includes(inputValue.toLowerCase()),
  );

  const getStickerById = () => {
    return stickers.find((item) => item.id === idSticker);
  };

  return (
    <div className="mx-auto w-1/2 pt-8 text-center mb-8">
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

          {/* <picture className="hover:transition-transform hover:rotate-2">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original"
              alt="img1"
            />
          </picture>
          <picture className="hover:transition-transform hover:rotate-2">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original"
              alt="img1"
            />
          </picture>
          <picture className="hover:transition-transform hover:rotate-2">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original"
              alt="img1"
            />
          </picture> */}
        </div>
      </section>
      {idSticker != null && (
        <div
          id="modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/60"
        >
          <ModalStickerInfoApp
            getStickerById={getStickerById}
            setIdSticker={setIdSticker}
          />
        </div>
      )}
    </div>
  );
};

export default HomeScreen;
