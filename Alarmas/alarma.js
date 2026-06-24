import { AlarmaFactory } from "./alarma-factory.js";
import { GestorAlarmas } from "./gestor-alarmas.js";

const factory = new AlarmaFactory();
const gestor = new GestorAlarmas();

const modal = document.getElementById("modalAlarma");
const btnAgregar = document.querySelector(".btn-float");
const btnGuardar = document.getElementById("guardarAlarma");
const btnCancelar = document.getElementById("cancelarAlarma");
const contenedor = document.getElementById("contenedor-alarmas");

btnAgregar.addEventListener("click", () => {

    modal.classList.remove("oculto");

});

btnCancelar.addEventListener("click", () => {

    modal.classList.add("oculto");

});

btnGuardar.addEventListener("click", () => {
});

btnGuardar.addEventListener("click", () => {

    const hora = document.getElementById("horaAlarma").value;
    const titulo = document.getElementById("tituloAlarma").value;
    const tipo = document.getElementById("tipoAlarma").value;

    const alarma =
    factory.crearAlarma(
        tipo,
        hora,
        titulo
    );

    gestor.agregarAlarma(alarma);

    renderizarAlarmas();

    modal.classList.add("oculto");

});

function renderizarAlarmas(){

    contenedor.innerHTML = "";

    gestor.obtenerAlarmas().forEach(alarma => {

        const tarjeta =
        document.createElement("div");

        tarjeta.classList.add("alarma-card");

        tarjeta.innerHTML = `
            <div class="hora">
                ${alarma.hora}
            </div>

            <h3>${alarma.titulo}</h3>
        `;

        contenedor.appendChild(tarjeta);

    });

}

document.getElementById("btnNotas")
.addEventListener("click", () => {

    window.location.href =
    "../Notas/notas.html";

});

document.getElementById("btnCalendario")
.addEventListener("click", () => {

    window.location.href =
    "../Calendario/calendario.html";

});