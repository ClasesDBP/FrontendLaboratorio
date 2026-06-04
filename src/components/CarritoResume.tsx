import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";
import { crearPedido } from "../services/pedidoService";

type Props = {
    usuarioId: number | null;
}


function CarritoResume({ usuarioId }: Props) {

    const context = useContext(CarritoContext);
    if (!context) return null;

    const { carrito, setCarrito } = context;

    const confirmarPedido = async () => {
        
        if (!usuarioId) {
            alert("No hay un userID")
            return;
        }

        const pedido ={
            usuarioId,
            items: carrito.map((plato) => ({
                platoId: plato.id,
                cantidad: 1
            }))
        };

        await crearPedido(pedido);
        alert("Pedido creado con exito");
        setCarrito([]);

    }

    return (
        <div className="mt-4 bg-slate-700 border broder-slate-900 px-4 py-2 rounded-xl inline-block">
            Carrito: {carrito.length} items

            <button onClick={confirmarPedido} className="bg-green-400">
                Confirmar Pedido
            </button>

        </div>
    )

}


export default CarritoResume;