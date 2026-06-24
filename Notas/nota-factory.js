import { NotaSimple } from "./nota-simple.js";
import { NotaFijada } from "./nota-fijada.js";

export class NotaFactory {

    crearNota(tipo, titulo, contenido){

        switch(tipo){

            case "simple":
                return new NotaSimple(titulo, contenido);

            case "fijada":
                return new NotaFijada(titulo, contenido);

            default:
                throw new Error("Tipo de nota no válido");
        }
    }
}