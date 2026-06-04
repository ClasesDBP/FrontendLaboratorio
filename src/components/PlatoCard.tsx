import React, { useEffect, useState } from "react";
import type { Plato } from "../interfaces/Plato";
import { CarritoContext } from "../context/CarritoContext";

type Props = {
    plato: Plato;
};

function PlatoCard({plato}: Props) {

    const context = React.useContext(CarritoContext);
    if (!context) return null;
    const { carrito, setCarrito} = context;
    
    return(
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

            <button
                onClick = {() => setCarrito([...carrito, plato])}
                className=" bg-orange-500 text-white px-4 py-2 rounded-lg mt-4 hover:bg-orange-600 transition"
            >
                Agregar al carrito
            </button>
        </div>
      );
}


export default PlatoCard;