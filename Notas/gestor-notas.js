export class GestorNotas {

    constructor(){
        if(GestorNotas.instancia){
            return GestorNotas.instancia;
        }
        
        this.notas = [];
        GestorNotas.instancia = this;
    }

    agregarNota(nota){
        this.notas.push(nota);
    }

    obtenerNotas(){
        return this.notas;
    }
}