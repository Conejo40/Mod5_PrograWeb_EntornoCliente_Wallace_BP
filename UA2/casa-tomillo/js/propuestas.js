/* propuestas.js - Ejercicio 2 · Las tarjetas de la portada */

/* guardamos los datos de la sesion */
const sesion = document.getElementById("propuestas");

/* guardamos los datos de las tarjetas para contar las tarjetas */
const tarjetas = document.getElementsByClassName("tarjeta");
console.log(`Tarjetas en la página: ${tarjetas.length}`);

/* guardamos la info de todos los titulos para mostrar los titulos */
const titulos = document.querySelectorAll(".tarjeta-titulo");
titulos.forEach((t) => {console.log(`Titulo: ${t.textContent}`);})

/* guardamos los datos de los parrafos para saber la cantidad */
const parrafos = sesion.getElementsByTagName("p");
console.log(`Párrafos en la sección: ${parrafos.length}`);

/* Ponemos tarjeta-dato en negrita */
const precio = document.querySelector(".tarjeta-dato");
precio.innerHTML = "<strong>4 sesiones · ₡68 000</strong>";

/* por ultimo agregamos un un aviso a ultimo de la sesion */
const aviso = document.createElement("p");
aviso.textContent = "Matricula Abierta: ₡10 000 por persona."
aviso.innerHTML = "<p style='text-align: center; color: #6e6e6e'>Matricula Abierta: ₡10 000 por persona.</p>";

sesion.append(aviso);