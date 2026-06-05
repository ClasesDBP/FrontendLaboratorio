import { useEffect, useState } from "react";
import type { Plato } from "../interfaces/Plato";
import { obtenerMenu } from "../services/platoService";

// Hook personalizado para manejar el menú de platos
export function useMenu(){

    const [platos, setPlatos] = useState<Plato[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        cargarMenu();
    }, []);

      const cargarMenu = async () => {
        const data = await obtenerMenu();
        console.log(data);
        setPlatos(data);
        setLoading(false);
      };

    return {platos, loading};

}