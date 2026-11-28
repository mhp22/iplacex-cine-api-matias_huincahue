
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { MongoClient } from "mongodb";

const envPath = fileURLToPath(new URL("../../.env", import.meta.url));
const { parsed } = dotenv.config({ path: envPath, quiet: true });
const uri = parsed?.MONGODB_URI ?? process.env.MONGODB_URI;
const dbName = parsed?.DB_NAME ?? process.env.DB_NAME ?? "cine-db";

let client;
let database;

export async function connectDB() {
    if (!uri) {
        throw new Error("Falta configurar MONGODB_URI");
    }

    const mongoClient = client ??= new MongoClient(uri);

    try {
        await mongoClient.connect();

        database = mongoClient.db(dbName);
        await database.command({ ping: 1 });

        console.log("Conexión a MongoDB Atlas exitosa");

        return database;
    } catch (error) {
        database = undefined;
        client = undefined;
        await mongoClient.close().catch(() => { });
        throw error;
    }
}

export function getDB() {
    if (!database) {
        throw new Error("La base de datos no está conectada");
    }

    return database;
}
