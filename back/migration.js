import pool from "./config/connection.js";

export async function initDb() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS app (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            energy VARCHAR(45),
            difficult VARCHAR(45),
            status VARCHAR(45),
            minutes INT
            );
    `);

    console.log("✅ app table ready");
}


