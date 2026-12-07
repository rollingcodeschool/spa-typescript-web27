import { Sticker } from "../types";

const ModalStickerUpdateApp = () => {
  return (
    <article className="w-full mx-2 md:w-1/2 bg-slate-200 rounded-2xl shadow-2xl">
      <header className="flex justify-end bg-slate-500 px-2">
        <button className="cursor-pointer">X</button>
      </header>
      <form>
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
