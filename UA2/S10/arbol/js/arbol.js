/* arbol.js - Ejercicio 1 · El árbol de nodos */

/* Guardamos la informacion del body */
const cuerpo = document.body;
console.log(`Hijos del <body>: ${cuerpo.children.length}`);

/* Recorremos los hijos del body segun su etiqueta */
for (const hijo of cuerpo.children) {
  console.log(`Hijos del <body>: ${hijo.tagName}`);
}

/* Guardamos la informacion de la lista ul */
const lista = document.getElementsByTagName("ul");
console.log(`Talleres de la lista <ul>: ${lista[0].children.length}`);
console.log(`Primer taller: ${lista[0].firstElementChild.textContent}`);
console.log(`Padre de <ul>: ${lista[0].parentElement.tagName}`);