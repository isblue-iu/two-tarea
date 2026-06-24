export class GestorAlarmas {

    constructor(){

        if(GestorAlarmas.instancia){
            return GestorAlarmas.instancia;
        }

        this.alarmas = [];

        GestorAlarmas.instancia = this;

    }

    agregarAlarma(alarma){

        this.alarmas.push(alarma);

    }

    obtenerAlarmas(){

        return this.alarmas;

    }

}