/* inscribir.js - Ejercicio 1 · El formulario inscribe en el grupo */
document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.querySelector("#inscripcion form");
  const nombre = document.getElementById("nombre");
  const personas = document.getElementById("personas");

  if (!formulario || !nombre || !personas) {
    console.error("No se encontro el formulario, el nombre o la cantidad de cupos");
    return;
  }
})

enviar.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nombreLimpio = nombre.value.trim();
  const cantidad = Number(personas.value);
  if (nombreLimpio === "" || !nombre.integer(cantidad) || cantidad < 1 || cantidad > 8) {
    console.warn("Ingrese un nombre y una cantidad valida (1 a 8)");
    return;
  }
  const aceptada = controlador.inscribir(nombreLimpio, cantidad);
  if (aceptada) {
    controlador.actualizar();
    formulario.reset();
  }
  personas.addEventListener("input", () => {
    console.log("Cupos solicitados: ", Number(personas.value)
    );
  })
});