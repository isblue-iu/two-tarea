import { AlarmaNormal } from "./alarma-normal.js";
import { AlarmaPrioridad } from "./alarma-prioridad.js";

export class AlarmaFactory {

    crearAlarma(tipo, hora, titulo){

        if(tipo === "prioridad"){
            return new AlarmaPrioridad(
                hora,
                titulo
            );
        }

        return new AlarmaNormal(
            hora,
            titulo
        );

    }

}