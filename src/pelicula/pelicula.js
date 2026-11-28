import { Int32 } from "mongodb";

const INT32_MIN = -2147483648;
const INT32_MAX = 2147483647;

/**
 * Tipos BSON (Película):
 *  - _id:         ObjectId (autogenerado por el driver)
 *  - nombre:      string
 *  - generos:     array
 *  - anioEstreno: int (BSON Int32)
 */
export const Pelicula = (nombre, generos, anioEstreno) => {
    const anio = Number.isInteger(anioEstreno) && anioEstreno >= INT32_MIN && anioEstreno <= INT32_MAX
        ? new Int32(anioEstreno)
        : anioEstreno;

    return {
        nombre: nombre,
        generos: generos,
        anioEstreno: anio
    };
};
