import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/pedidos`;


type PedidoItem = {
    platoId: number;
    cantidad: number;
}

type CrearPedidoRequest = {
    usuarioId: number;
    items: PedidoItem[];
}

export const crearPedido = async ( pedido: CrearPedidoRequest ) => {

    const response = await axios.post(API_URL, pedido);
    return response.data

}

export const obtenerPedidosPorUsuario = async (usuarioId: number) => {
    const response = await axios.get(`${API_URL}/usuario/${usuarioId}`);
    return response.data
}