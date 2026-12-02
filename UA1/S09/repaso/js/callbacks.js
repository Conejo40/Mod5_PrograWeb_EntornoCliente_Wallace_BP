/* callbacks.js - Ejercicio 1 · Del ciclo al callback */

console.log("— Con ciclos —");

/* Muestra los cursos enumerados */
cursos.forEach((c, i) => console.log(`${i + 1}. ${c.nombre}`));

/* Crea un objeto nuevo y cada dato le suma 10000 */
const totalCurso = cursos.map((t) => t.precio + 10000);
console.log(`Con matricula: ${totalCurso}`);

/* Crea un objeto nuevo, y filtra y guarda los datos con nivel: "Inicial" */
const nivel = cursos.filter((n) => n.nivel === "Inicial").map((n) => n.nombre)
console.log(`Inicial: ${nivel}`);