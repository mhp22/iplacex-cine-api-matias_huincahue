import { Int32 } from "mongodb";

const INT32_MIN = -2147483648;
const INT32_MAX = 2147483647;

/**
 * Tipos BSON (Actor):
 *  - _id:          ObjectId (autogenerado por el driver)
 *  - idPelicula:   string
 *  - nombre:       string
 *  - edad:         int (BSON Int32)
 *  - estaRetirado: bool
 *  - premios:      array
 */
export const Actor = (idPelicula, nombre, edad, estaRetirado, premios) => {
    const edadInt = Number.isInteger(edad) && edad >= INT32_MIN && edad <= INT32_MAX
        ? new Int32(edad)
        : edad;

    return {
        idPelicula: idPelicula,
        nombre: nombre,
        edad: edadInt,
        estaRetirado: estaRetirado,
        premios: premios
    };
};
