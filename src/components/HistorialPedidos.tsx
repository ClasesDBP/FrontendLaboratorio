import { useEffect, useState } from "react";
import { obtenerPedidosPorUsuario } from "../services/pedidoService";



type HistorialPedidosProps = {
    usuarioId: number | null;
}



export function HistorialPedidos({usuarioId}: HistorialPedidosProps ){

    const [pedidos, setPedidos] = useState<any[]>([]);

    useEffect(() => {
        if (!usuarioId) return;

        obtenerPedidosPorUsuario(usuarioId).then(
            (data) => {
                console.log("Pedidos obtenidos:", data);
                setPedidos(data);
            }
        );

    }, [usuarioId]);

    if (!usuarioId) return;


    // const platosDuplicados = pedidos.items.reduce(
    //     (acc: any, item: any) => {

    //         const nombre =
    //             item.nombrePlato;

    //         if(!acc[nombre]){
    //             acc[nombre] = 0;
    //         }

    //         acc[nombre] += item.cantidad;

    //         return acc;
    //     }
    // )

    return (

        <div>
            <h2>Historial de pedidos</h2>

            {pedidos.length === 0 ?(
                <p>No hay pedidos realizados</p>
            ) : (

                pedidos.map((pedido, index) => 
                (
                    <div
                        key={pedido.id}
                        className="bg-slate-400 p-4 rounded-lg shadow-md m-4"
                    >
                        <h2 className="text-black ">Pedido #{index + 1}</h2>

                        {
                          pedido.items.map((item:any, index:number) => (
                            <div key={index}>
                                <p>
                                    Plato ID: {item.platoId}
                                </p>
                                <p>
                                    Plato nombre: {item.nombrePlato}
                                </p>
                                <p>
                                    Cantidad: {item.cantidad}
                                </p>
                                <p>
                                    Precio: {item.precioUnitario}
                                </p>
                            </div>
                          ))
                        }
                    </div>
                ))
            )}
        </div>
    )


}



// import { useEffect, useState } from "react";
// import { obtenerPedidosPorUsuario } from "../services/pedidoService";



// type HistorialPedidosProps = {
//     usuarioId: number | null;
// }



// export function HistorialPedidos({usuarioId}: HistorialPedidosProps ){

//     const [pedidos, setPedidos] = useState<any[]>([]);

//     useEffect(() => {
//         if (!usuarioId) return;

//         obtenerPedidosPorUsuario(usuarioId).then(
//             (data) => {
//                 console.log("Pedidos obtenidos:", data);
//                 setPedidos(data);
//             }
//         );

//     }, [usuarioId]);

//     if (!usuarioId) return;


//     const platosDuplicados = pedidos.items.reduce(
//         (acc: any, item: any) => {

//             const nombre =
//                 item.nombrePlato;

//             if(!acc[nombre]){
//                 acc[nombre] = 0;
//             }

//             acc[nombre] += item.cantidad;

//             return acc;
//         }
//     )

//     return (

//         <div>
//             <h2>Historial de pedidos</h2>

//             {pedidos.length === 0 ?(
//                 <p>No hay pedidos realizados</p>
//             ) : (


//                 {
//                     Object.entries(platosDuplicados).map(([nombre, cantidad]) => (
//                         <div key={String(nombre)}>
//                             <p>Plato: {String(nombre)}</p>
//                             <p>Cantidad: {Number(cantidad)}</p>
//                         </div>
//                     )
//                 }

                
//             )}
//         </div>
//     )


// }


