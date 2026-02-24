import mysql from "mysql2/promise";
import {createQueryBuilder} from "./queryBuilder.js";

const db = mysql.createPool({
    host: process.env.DB_HOST||"",
    user: process.env.DB_USER||"",
    password:  process.env.DB_PASSWORD||"",
    database:  process.env.DB_NAME||"",
    port:  process.env.DB_USER||3306,
    waitForConnections: true,
    connectionLimit: 10,
});
export const db=createQueryBuilder(pool)

export default db;