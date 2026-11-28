
import { ObjectId } from "mongodb";
import { getDB } from "../common/db.js";
import { Actor } from "./actor.js";

const actorCollection = () => getDB().collection("actores");
const peliculaCollection = () => getDB().collection("peliculas");

export async function handleInsertActorRequest(req, res) {
    const { pelicula, nombre, edad, estaRetirado, premios } = req.body ?? {};

    if (
        typeof pelicula !== "string" ||
        !pelicula.trim() ||
        typeof nombre !== "string" ||
        !nombre.trim() ||
        !Number.isInteger(edad) ||
        edad < 0 ||
        typeof estaRetirado !== "boolean" ||
        !Array.isArray(premios)
    ) {
        return res.status(400).json({
            mensaje: "Datos de actor inválidos"
        });
    }

    return peliculaCollection()
        .find({ nombre: pelicula.trim() })
        .limit(2)
        .toArray()
        .then(peliculas => {
            if (peliculas.length === 0) {
                return res.status(404).json({
                    mensaje: "Película no encontrada"
                });
            }

            if (peliculas.length > 1) {
                return res.status(409).json({
                    mensaje: "Existe más de una película con ese nombre"
                });
            }

            const actor = Actor(
                peliculas[0]._id.toString(),
                nombre,
                edad,
                estaRetirado,
                premios
            );

            return actorCollection()
                .insertOne(actor)
                .then(resultado => {
                    return res.status(201).json({
                        mensaje: "Actor registrado correctamente",
                        _id: resultado.insertedId
                    });
                });
        })
        .catch(error => {
            console.error("Error al registrar actor:", error.message);

            return res.status(500).json({
                mensaje: "Error al registrar actor"
            });
        });
}

export async function handleGetActoresRequest(req, res) {
    return actorCollection()
        .find({})
        .toArray()
        .then(actores => {
            return res.status(200).json(actores);
        })
        .catch(error => {
            console.error("Error al obtener actores:", error.message);

            return res.status(500).json({
                mensaje: "Error al obtener actores"
            });
        });
}

export async function handleGetActorByIdRequest(req, res) {
    let id;

    try {
        id = new ObjectId(req.params.id);
    } catch (error) {
        return res.status(400).json({
            mensaje: "ID de actor inválido"
        });
    }

    return actorCollection()
        .findOne({ _id: id })
        .then(actor => {
            if (!actor) {
                return res.status(404).json({
                    mensaje: "Actor no encontrado"
                });
            }

            return res.status(200).json(actor);
        })
        .catch(error => {
            console.error("Error al buscar actor:", error.message);

            return res.status(500).json({
                mensaje: "Error al buscar actor"
            });
        });
}

export async function handleGetActoresByPeliculaIdRequest(req, res) {
    let peliculaId;

    try {
        peliculaId = new ObjectId(req.params.pelicula);
    } catch (error) {
        return res.status(400).json({
            mensaje: "ID de película inválido"
        });
    }

    return peliculaCollection()
        .findOne({ _id: peliculaId })
        .then(pelicula => {
            if (!pelicula) {
                return res.status(404).json({
                    mensaje: "Película no encontrada"
                });
            }

            return actorCollection()
                .find({ idPelicula: peliculaId.toString() })
                .toArray()
                .then(actores => {
                    return res.status(200).json(actores);
                });
        })
        .catch(error => {
            console.error("Error al obtener actores de la película:", error.message);

            return res.status(500).json({
                mensaje: "Error al obtener actores de la película"
            });
        });
}
