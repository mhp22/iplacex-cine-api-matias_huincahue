
import { ObjectId } from "mongodb";
import { getDB } from "../common/db.js";
import { Pelicula } from "./pelicula.js";

const peliculaCollection = () => getDB().collection("peliculas");

export async function handleInsertPeliculaRequest(req, res) {
    const { nombre, generos, anioEstreno } = req.body ?? {};

    if (
        typeof nombre !== "string" ||
        !nombre.trim() ||
        !Array.isArray(generos) ||
        !generos.every(genero => typeof genero === "string") ||
        !Number.isInteger(anioEstreno)
    ) {
        return res.status(400).json({
            mensaje: "Datos de película inválidos"
        });
    }

    const pelicula = Pelicula(nombre, generos, anioEstreno);

    return peliculaCollection()
        .insertOne(pelicula)
        .then(resultado => {
            return res.status(201).json({
                mensaje: "Película registrada correctamente",
                _id: resultado.insertedId
            });
        })
        .catch(error => {
            console.error("Error al registrar película:", error.message);

            return res.status(500).json({
                mensaje: "Error al registrar película"
            });
        });
}

export async function handleGetPeliculasRequest(req, res) {
    return peliculaCollection()
        .find({})
        .toArray()
        .then(peliculas => {
            return res.status(200).json(peliculas);
        })
        .catch(error => {
            console.error("Error al obtener películas:", error.message);

            return res.status(500).json({
                mensaje: "Error al obtener películas"
            });
        });
}

export async function handleGetPeliculaByIdRequest(req, res) {
    let id;

    try {
        id = new ObjectId(req.params.id);
    } catch (error) {
        return res.status(400).json({
            mensaje: "ID de película inválido"
        });
    }

    return peliculaCollection()
        .findOne({ _id: id })
        .then(pelicula => {
            if (!pelicula) {
                return res.status(404).json({
                    mensaje: "Película no encontrada"
                });
            }

            return res.status(200).json(pelicula);
        })
        .catch(error => {
            console.error("Error al buscar película:", error.message);

            return res.status(500).json({
                mensaje: "Error al buscar película"
            });
        });
}

export async function handleUpdatePeliculaByIdRequest(req, res) {
    let id;

    try {
        id = new ObjectId(req.params.id);
    } catch (error) {
        return res.status(400).json({
            mensaje: "ID de película inválido"
        });
    }

    const { nombre, generos, anioEstreno } = req.body ?? {};

    if (
        typeof nombre !== "string" ||
        !nombre.trim() ||
        !Array.isArray(generos) ||
        !generos.every(genero => typeof genero === "string") ||
        !Number.isInteger(anioEstreno)
    ) {
        return res.status(400).json({
            mensaje: "Datos de película inválidos"
        });
    }

    const pelicula = Pelicula(nombre, generos, anioEstreno);

    return peliculaCollection()
        .updateOne(
            { _id: id },
            { $set: pelicula }
        )
        .then(resultado => {
            if (resultado.matchedCount === 0) {
                return res.status(404).json({
                    mensaje: "Película no encontrada"
                });
            }

            return res.status(200).json({
                mensaje: "Película actualizada correctamente",
                modificados: resultado.modifiedCount
            });
        })
        .catch(error => {
            console.error("Error al actualizar película:", error.message);

            return res.status(500).json({
                mensaje: "Error al actualizar película"
            });
        });
}

export async function handleDeletePeliculaByIdRequest(req, res) {
    let id;

    try {
        id = new ObjectId(req.params.id);
    } catch (error) {
        return res.status(400).json({
            mensaje: "ID de película inválido"
        });
    }

    return peliculaCollection()
        .deleteOne({ _id: id })
        .then(resultado => {
            if (resultado.deletedCount === 0) {
                return res.status(404).json({
                    mensaje: "Película no encontrada"
                });
            }

            return res.status(200).json({
                mensaje: "Película eliminada correctamente"
            });
        })
        .catch(error => {
            console.error("Error al eliminar película:", error.message);

            return res.status(500).json({
                mensaje: "Error al eliminar película"
            });
        });
}
