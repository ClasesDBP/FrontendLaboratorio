import { useEffect, useState } from "react";

import type { Plato } from "./interfaces/Plato";

import { obtenerMenu } from "./services/platoService";

function App() {

  const [platos, setPlatos] =
    useState<Plato[]>([]);

  useEffect(() => {

    cargarMenu();

  }, []);

  const cargarMenu = async () => {

    const data = await obtenerMenu();

    console.log(data);

    setPlatos(data);

  };

 return (
  <div className="min-h-screen bg-slate-950 text-white px-8 py-10">

    <div className="max-w-6xl mx-auto">

      <div className="mb-10 text-center">
        <p className="text-orange-400 font-semibold mb-2">
          Menú del día
        </p>

        <h1 className="text-5xl font-bold">
          Restaurant App
        </h1>

        <p className="text-slate-400 mt-3">
          Explora los platos disponibles desde nuestra API.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {platos.map((plato) => (
          <div
            key={plato.id}
            className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg hover:scale-105 transition"
          >
            <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center font-bold mb-4">
              {plato.id}
            </div>

            <h2 className="font-bold text-2xl mb-2">
              {plato.nombre}
            </h2>

            <p className="text-slate-300">
              {plato.descripcion}
            </p>
          </div>
        ))}

      </div>

    </div>

  </div>
);

}

export default App;