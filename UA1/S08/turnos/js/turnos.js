/* turnos.js - Ejercicio 3 · Turnos con closure */

/* Funcion que devuelve otra */
function crearTurnos(taller) {
  let numero = 0;
  return (numero) => {
    numero++;
    return `turno ${numero}`;
  }
}

const Panaderia = crearTurnos();
const tartas = crearTurnos();
console.log(`Panadería · ${Panaderia(0)}`);
console.log(`Panadería · ${Panaderia(1)}`);
console.log(`Tartas · ${tartas(0)}`);
console.log(`Tartas · ${tartas(2)}`);