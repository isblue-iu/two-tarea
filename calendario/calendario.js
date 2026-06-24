import { FechaImportante } from "./fecha-importante.js";
import { GestorCalendario } from "./gestor-calendario.js";

const gestor = new GestorCalendario();
const modal = document.getElementById("modalCalendario");
const btnAgregar = document.querySelector(".btn-float");
const btnGuardar = document.getElementById("guardarEvento");
const btnCancelar = document.getElementById("cancelarEvento");
const contenedor = document.getElementById("contenedor-eventos");

btnAgregar.addEventListener("click", () => {
    modal.classList.remove("oculto");
});

btnCancelar.addEventListener("click", () => {
    modal.classList.add("oculto");
});

btnGuardar.addEventListener("click", () => {

    const titulo = document.getElementById("tituloEvento").value;
    const fecha = document.getElementById("fechaEvento").value;
    const hora = document.getElementById("horaEvento").value;

    const evento =
    new FechaImportante(
        titulo,
        fecha,
        hora
    );

    gestor.agregarEvento(evento);

    renderizarEventos();

    modal.classList.add("oculto");

});

function renderizarEventos(){

    contenedor.innerHTML = "";

    gestor.obtenerEventos().forEach(evento => {

        const tarjeta =
        document.createElement("div");

        tarjeta.classList.add("evento-card");

        tarjeta.innerHTML = `
            <h3>${evento.titulo}</h3>
            <p>${evento.fecha}</p>
            <p>${evento.hora}</p>
        `;

        contenedor.appendChild(tarjeta);
    });
}

document.getElementById("btnNotas")
.addEventListener("click", () => {

    window.location.href =
    "../Notas/notas.html";

});

document.getElementById("btnAlarmas")
.addEventListener("click", () => {

    window.location.href =
    "../Alarmas/alarmas.html";

});