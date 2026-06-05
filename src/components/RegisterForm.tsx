import { useState } from "react";
import { register } from "../services/authService";

type RegisterProps = {
    setPantalla: (pantalla: "login" | "register" | "menu") => void;
}

function RegisterForm({setPantalla}: RegisterProps){
    const [username, setUsername] = useState("");
    const [nombreCompleto, setNombreCompleto] = useState("");
    const [correoElectronico, setCorreoElectronico] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {
        await register({
            username,
            nombreCompleto,
            correoElectronico,
            password
        })

        setPantalla("login");
        alert("Registro exitoso");
    }

    
    return(
        <div className="bg-slate-700 p-6 rounded-lg mb-10">
            <h2>Registro</h2>
            <input placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)}/>
            <input placeholder="Nombre Completo" value={nombreCompleto} onChange={(e) => setNombreCompleto(e.target.value)} />
            <input type="email" placeholder="Correo Electronico" value={correoElectronico} onChange={(e) => setCorreoElectronico(e.target.value)}/>
            <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />

            <button onClick={handleRegister}>Registrar</button>

            <button onClick={() => {setPantalla("login")}} className="bg-green-500" >Iniciar sesion</button>
        </div>
    )
}


export default RegisterForm;