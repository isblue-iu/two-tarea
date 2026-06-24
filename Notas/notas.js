import { NotaFactory } from "./nota-factory.js";
import { GestorNotas } from "./gestor-notas.js";

const factory = new NotaFactory();
const gestor = new GestorNotas();

const modal = document.getElementById("modalNota");
const btnAgregar = document.querySelector(".btn-float");
const btnGuardar = document.getElementById("guardarNota");
const btnCancelar = document.getElementById("cancelarNota");
const contenedor = document.querySelector(".contenedor-notas");

btnAgregar.addEventListener("click", () => {

    modal.classList.remove("oculto");

});

btnCancelar.addEventListener("click", () => {

    modal.classList.add("oculto");

});
//con fer
btnGuardar.addEventListener("click", async () => {

    const titulo = document.getElementById("tituloNota").value;
    const contenido = document.getElementById("contenidoNota").value;
    const tipo = document.getElementById("tipoNota").value;

    const nota = factory.crearNota(
        tipo,
        titulo,
        contenido
    );

    console.log("Enviando nota:", nota);

    gestor.agregarNota(nota);

    const respuesta = await fetch("/api/notas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(nota)
    });

    console.log("Respuesta:", respuesta.status);

    renderizarNotas();

    modal.classList.add("oculto");

});

function renderizarNotas(){

    contenedor.innerHTML = "";

    gestor.obtenerNotas().forEach(nota => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("nota-card");

        tarjeta.innerHTML = `
            <h3>${nota.titulo}</h3>
            <p>${nota.contenido}</p>
        `;

        contenedor.appendChild(tarjeta);

    });
}

async function cargarNotas(){

    const respuesta = await fetch("/api/notas");
    const notas = await respuesta.json();
    gestor.notas = notas;
    renderizarNotas();

}

cargarNotas();

document.getElementById("btnCalendario")
.addEventListener("click", () => {

    window.location.href =
    "../Calendario/calendario.html";

});

document.getElementById("btnAlarmas")
.addEventListener("click", () => {

    window.location.href =
    "../Alarmas/alarmas.html";

});