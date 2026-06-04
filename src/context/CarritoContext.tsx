import { createContext } from "react";
import type { Plato } from "../interfaces/Plato";


type CarritoContextType = {
    carrito: Plato[];
    setCarrito: React.Dispatch<React.SetStateAction<Plato[]>>;
}


export const CarritoContext = createContext< CarritoContextType | null >(null);
