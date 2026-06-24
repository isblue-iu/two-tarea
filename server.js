//Aqui conectamos bs de datos
import db from "./database.js";
import "./database.js";
// se cambio de com.. a module
import http from "http";
import fs from "fs";
import path from "path";

const server = http.createServer((req,res)=>{

    if(req.url === "/api/test"){
    
        res.writeHead(200,{
            "Content-Type":"application/json"
        });

        res.end(JSON.stringify({
            mensaje:"API funcionando"
        }));

        return;
   }
   //ruta de notas
   if(req.url === "/api/notas" && req.method === "POST"){

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {

            const nota = JSON.parse(body);
            console.log("Nota recibida", nota);

            db.run(
                `INSERT INTO notas
                (titulo, contenido, tipo)
                VALUES (?, ?, ?)`,
                [
                    nota.titulo,
                    nota.contenido,
                    nota.tipo
                ],
                function(err){

                    if(err){

                        res.writeHead(500);

                        res.end(
                            JSON.stringify({
                                error: err.message
                            })
                        );

                        return;
                    }

                    res.writeHead(201,{
                        "Content-Type":"application/json"
                    });

                    res.end(
                        JSON.stringify({
                            mensaje:"Nota guardada",
                            id:this.lastID
                        })
                    );

                }
            );

        });

        return;
    }

    if(req.url === "/api/notas" && req.method === "GET"){

        db.all(
            "SELECT * FROM notas",
            [],
            (err, rows) => {

                if(err){

                    res.writeHead(500,{
                        "Content-Type":"application/json"
                    });

                    res.end(JSON.stringify({
                        error: err.message
                    }));

                    return;
                }

                res.writeHead(200,{
                    "Content-Type":"application/json"
                });

                res.end(JSON.stringify(rows));

            }
        );

        return;
    }

    let ruta = req.url === "/"
        ? "./index.html"
        : "." + req.url;

    const extension = path.extname(ruta);

    const tipos = {
        ".html":"text/html",
        ".css":"text/css",
        ".js":"application/javascript"
    };

    fs.readFile(ruta,(error,contenido)=>{

        if(error){
            res.writeHead(404);
            res.end("Archivo no encontrado");
            return;
        }

        res.writeHead(200,{
            "Content-Type":
            tipos[extension] || "text/plain"
        });

        res.end(contenido);

    });

});

server.listen(3000,()=>{
    console.log("Servidor iniciado");
});