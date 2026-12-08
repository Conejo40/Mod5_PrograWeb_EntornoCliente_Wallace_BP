/* predice.js - Ejercicio 5 (tarea) · ¿Qué muestra? */

const titulo = document.getElementById("titulo").textContent;
console.log(titulo);
 
const platos = document.getElementsByClassName("plato").length;
console.log(platos);

const plato = document.querySelector(".plato").textContent
console.log(plato);

const plato1 = document.querySelectorAll("li")[1].textContent
console.log(plato1);

const etiqueta = document.getElementById("precio").parentElement.tagName
console.log(etiqueta);

const p = document.querySelector("p"); p.innerHTML = "Precio: <strong>₡5 000</strong>";

console.log(p);

/* (después del innerHTML) */
console.log(p.textContent);

const precio = document.getElementById("precio") /* (después del innerHTML) */
console.log(precio);