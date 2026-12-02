import { useEffect, useState } from "react";
import { getStickers } from "../helpers/stickers";
import { Sticker } from "../types";

const AdminScreen = () => {
  const [stickers, setStickers] = useState<Sticker[]>([]);
  useEffect(() => {
    cargarStickers();
  }, []);

  function cargarStickers(): void {
    const respuesta = getStickers();
    console.log(respuesta);
    if (respuesta.ok) {
      setStickers(respuesta.data ?? []);
    }
  }

  return (
    <>
      <div className="flex justify-center pt-8">
        <h1 className="text-4xl text-center">Administración😎</h1>
      </div>
      <div className="flex justify-center px-4 py-8 sm:px-8">
        <div className="w-full max-w-5xl overflow-x-auto rounded-2xl border border-violet-100 bg-white shadow-lg shadow-violet-100/60">
          <table className="min-w-full text-left text-sm text-slate-700">
            <thead className="bg-violet-100 text-xs uppercase tracking-wider text-violet-900">
              <tr>
                <th className="px-6 py-4 font-semibold">#</th>
                <th className="px-6 py-4 font-semibold">Nombre</th>
                <th className="px-6 py-4 font-semibold">Imagen</th>
                <th className="px-6 py-4 font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-violet-100">
              {stickers.map((sticker) => (
                <tr
                  key={sticker.id}
                  className="transition-colors hover:bg-violet-50/70"
                >
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-500">
                    {sticker.id}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-800">
                    {sticker.nombre}
                  </td>
                  <td className="px-6 py-3">
                    <img
                      className="h-12 w-12 rounded-xl border border-pink-100 bg-pink-50 object-cover"
                      src={sticker.url}
                      alt={sticker.nombre}
                    />
                  </td>
                  <td>
                    <div className="flex justify-center items-center gap-3">
                      <button className="rounded-2xl px-5 py-2 text-slate-50 bg-red-500">
                        x
                      </button>
                      <button className="rounded-2xl px-5 py-2 text-slate-50 bg-yellow-500">
                        <i className="bi bi-pencil-square"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminScreen;
