import { use, useEffect, useState } from "react";
import type { Plato } from "./interfaces/Plato";
import PlatoCard from "./components/PlatoCard";
import { useMenu } from "./hooks/useMenu";
import { CarritoContext } from "./context/CarritoContext";
import CarritoResume from "./components/CarritoResume";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import { HistorialPedidos } from "./components/HistorialPedidos";

function App() {

  const [usuarioId, setUsuarioId] = useState<number | null>(null);

  const {platos, loading} = useMenu();
  const [carrito, setCarrito] = useState<Plato[]>([]);

  const [pantalla, setPantalla] = useState<"login" | "register" | "menu">("login");

  useEffect(()=>{
    const usuarioGuardado = localStorage.getItem("usuario");
    if (usuarioGuardado){
      const usuario = JSON.parse(usuarioGuardado);
      setUsuarioId(usuario.id)
      setPantalla("menu");
    }
  })

 return (
  <CarritoContext.Provider value={{carrito, setCarrito}}>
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

      {pantalla === "login" && 

        <LoginForm setUsuarioId={setUsuarioId} setPantalla={setPantalla} />
      
      }

      {pantalla === "register" && 

        <RegisterForm setPantalla={setPantalla} />
      
      }



      {usuarioId && (
        <div>

          <p>
            Usuario ID: {usuarioId}
          </p>

          <button onClick={() => {
              localStorage.removeItem("usuario");
              setUsuarioId(null);
            }}
            className="bg-red-500" 
          >
            Cerrar Sesión
          </button>

        </div>
        
      )}


      {pantalla=== "menu" && (
        <>

        {loading ?(
        <p> Cargando Menu...</p>
      ):(
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {platos.map((plato) => (
          <PlatoCard
            key={plato.id}
            plato={plato}
          />
        ))}
      </div>
      )}

      <CarritoResume usuarioId={usuarioId} />

      <HistorialPedidos usuarioId={usuarioId} />
        
        </>
      )}

    </div>

  </div>
  </CarritoContext.Provider>
);

}

export default App;