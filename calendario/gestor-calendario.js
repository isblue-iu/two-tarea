export class GestorCalendario {

    constructor(){

        if(GestorCalendario.instancia){
            return GestorCalendario.instancia;
        }

        this.eventos = [];

        GestorCalendario.instancia = this;

    }

    agregarEvento(evento){

        this.eventos.push(evento);

    }

    obtenerEventos(){

        return this.eventos;

    }

}