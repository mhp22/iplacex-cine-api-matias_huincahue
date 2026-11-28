
import express from "express";
import cors from "cors";
import { connectDB } from "./src/common/db.js";
import peliculaRoutes from "./src/pelicula/routes.js";
import ActorRoutes from "./src/actor/routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get("/", (req, res) => {
    res.status(200).send("Bienvenido al cine Iplacex");
});

app.use("/api", peliculaRoutes);
app.use("/api", ActorRoutes);

async function iniciarServidor() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Servidor Express iniciado en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Error al conectar con MongoDB Atlas:", error.message);
        process.exitCode = 1;
    }
}

iniciarServidor();
