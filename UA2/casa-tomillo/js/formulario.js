/* formulario.js - Ejercicio 4 · Los controles del formulario */

/* guardamos la info de todos los nombres con nivel */
const opciones = document.getElementsByName("nivel");
console.log(`Opciones de nivel: ${opciones.length}`);

/* se muestran los textos de los values */
opciones.forEach((o) => {console.log(`value de una opcion: ${o.value}`);});

/* guardamos la info de los inputs para saber cauntos son */
const etiquetas = document.getElementsByTagName("input");
console.log(`Campos <input> en la página: ${etiquetas.length}`);

/* guardamos la info de #taller para acceder a sus hijos directos */
const campos = document.querySelector("#taller");
const talleres = campos.querySelectorAll("option")
if (talleres.values !== talleres.values[0]) {
  talleres.forEach((t) => {console.log(`value de una opcion: ${t.value}`);});
}
console.log(talleres);