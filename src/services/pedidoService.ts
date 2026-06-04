import axios from "axios";

const API_URL = "http://localhost:8080/api/pedidos";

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