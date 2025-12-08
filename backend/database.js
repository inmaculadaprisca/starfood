const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./backend.db", (err) => {
    if (err) console.error("Error al conectar a la BD:", err.message);
    else console.log("Base de datos conectada correctamente");
});
db.run(`CREATE TABLE IF NOT EXISTS platos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    descripcion TEXT,
    precio REAL NOT NULL,
    imagen TEXT,
    vegetariano INTEGER DEFAULT 0,
    disponible INTEGER DEFAULT 1
)`);
module.exports = db;
