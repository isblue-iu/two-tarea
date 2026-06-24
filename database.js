import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./database.db", (err) => {

    if(err){
        console.error(err.message);
        return;
    }

    console.log("Base de datos conectada");

});

db.run(`
    CREATE TABLE IF NOT EXISTS notas(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        contenido TEXT NOT NULL,
        tipo TEXT NOT NULL
    )
`);

export default db;
