import { useState } from "react";
import { login } from "../services/authService";

type Props = {
    setUsuarioId: (id:number) => void;
    setPantalla: (pantalla: "login" | "register" | "menu") => void;
}

function LoginForm({setUsuarioId, setPantalla }: Props){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        await login({
            username,
            password
        })

        const response = await login({
            username,
            password
        })

        setUsuarioId(response.usuario.id);
        localStorage.setItem("usuario", JSON.stringify(response.usuario));
        setPantalla("menu");

        alert("Login exitoso");
    }

    
    return(
        <div className="bg-slate-700 p-6 rounded-lg mb-10">
            <h2>Inicio de Sesion</h2>
            <input placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)}/>
            <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />

            <button onClick={handleLogin}>Login</button>

            <button onClick={() => {setPantalla("register")}} className="bg-green-500">
                Crear cuenta
            </button>
        </div>
    )
}


export default LoginForm;