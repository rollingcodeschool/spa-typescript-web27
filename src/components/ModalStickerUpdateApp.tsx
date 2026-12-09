import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Sticker } from "../types";

interface Props {
  hideModal: () => void;
  sticker: Sticker | null;
  actualizarSticker: (datos: Sticker) => void;
}

const ModalStickerUpdateApp = ({
  hideModal,
  sticker,
  actualizarSticker,
}: Props) => {
  const [inputsValues, setInputsValues] = useState<Sticker | null>(sticker);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    console.log(e.target.name);
    setInputsValues((prev) =>
      prev ? { ...prev, [e.target.name]: e.target.value } : prev,
    );
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault(); //no se refresque la pantalla
    if (inputsValues) {
      actualizarSticker(inputsValues);
      hideModal();
    }
  };

  return (
    <article className="w-full mx-2 md:w-1/2 bg-slate-200 rounded-2xl shadow-2xl">
      <header className="flex justify-end bg-slate-500 px-2">
        <button className="cursor-pointer" onClick={hideModal}>
          X
        </button>
      </header>
      <form onSubmit={handleSubmit}>
        <section className="px-3">
          <div>
            <label
              htmlFor="nombre"
              className="mb-1 block font-medium text-slate-700"
            >
              Nombre
            </label>
            <input
              id="nombre"
              name="nombre"
              value={inputsValues?.nombre}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
            />
          </div>

          <div>
            <label
              htmlFor="detalle"
              className="mb-1 block font-medium text-slate-700"
            >
              Descripción
            </label>
            <textarea
              id="detalle"
              name="detalle"
              value={inputsValues?.detalle}
              onChange={handleChange}
              required
              rows={4}
              className="w-full resize-y rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
            />
          </div>

          <div>
            <label
              htmlFor="url"
              className="mb-1 block font-medium text-slate-700"
            >
              Imagen (URL)
            </label>
            <input
              id="url"
              name="url"
              value={inputsValues?.url}
              onChange={handleChange}
              type="url"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
            />
          </div>
        </section>

        <div className="grid p-3">
          <button className="bg-cyan-800 rounded-lg py-1 text-slate-200 hover:bg-cyan-900 transition-all ease-in-out delay-75">
            Actualizar
          </button>
        </div>
      </form>
    </article>
  );
};

export default ModalStickerUpdateApp;
