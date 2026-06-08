import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
//Rutas Paciente
import registerPaciente from "./src/routes/pacientesRegisterRoutes.js"

const app = express();


app.use(cors({
    origin:["http://localhost:5173","http://localhost:5174"],
    credentials: true
}))

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use("/api/pacientesRegister", registerPaciente);

export default app;