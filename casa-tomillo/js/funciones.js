/* Ejercicio 1 · Funciones para cotizar */

/* Funcion para formato en colones */
function enColones(formato) {
  /* el formato en colones me devuelve el texto */
  return formato.toLocaleString("es-CR");
}

/* Funcion con flechas para sumar */
const conMatricula = (monto) => monto + 10000;

/* Funcion para validar */
function costoGrupo(monto, cantidad) {
  if (isNaN(cantidad) || cantidad < 1 || cantidad > 8) {
    return "Cantidad inválida";
  } else if (cantidad >= 3) {
    return monto * 0.10 * 0.9;
  }
  const total = conMatricula(monto) * cantidad;
  return total;
}

console.log(enColones(95000));
console.log(conMatricula(68000));
console.log(enColones(costoGrupo(68000, 2)));
console.log(enColones(costoGrupo(95000, 3)));
console.log(enColones(costoGrupo(95000, 9)));