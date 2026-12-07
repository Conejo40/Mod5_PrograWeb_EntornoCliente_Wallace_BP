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
const campos = document.getElementById("taller");
const talleres = campos.querySelectorAll("option")
/* talleres.forEach((t) => {
  if (t.value !== "") {
    console.log(`Talleres en la lista: ${t.length}`);
    console.log(`Talleres en la lista: ${t.firstElementChild}`);
  }
}); */

console.log(`Talleres en la lista: ${talleres.length - 1}`);
for (const t of talleres) {
  if (t.value !== "") {
    /* console.log(`Talleres en la lista: ${t.}`); */
    console.log(`Talleres en la lista: ${t.firstChild.textContent}`);
    break;
  }
}