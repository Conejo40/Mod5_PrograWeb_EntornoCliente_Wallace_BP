/* cotizador.js - estimado en vivo y el boton envio */
/* Parte A. Estimado en vivo */

/* recargos por lugar como objeto */
const recargos = { estudio: 0, exteriores: 10000, domicilios: 15000 };

/* los 3 radios del grupo */
const radiosLugar = document.getElementsByName("lugar");

/* creamos un parrafo nuevo */
const estimado = document.createElement("p");
estimado.className = "estimado";

/* Agrega el grupo de opciones */
document.querySelector(".grupo-opciones").append(estimado);

/* Devuelve el value del radio marcado */
function lugarElegido() {
  for (const r of radiosLugar) {
    /* Recorre y verifica la opcion marcada */
    if (r.checked) {
      return r.value;
    }
  }
  return "";
}

/* calculos del estimado (precio del tipo + recargo del lugar) */
function calcularEstimado() {
  const base = preciosTipo[tipoSesion.value];
  const lugar = lugarElegido;
  if (base === undefined || lugar === "") {
    estimado.textContent = "Elija el tipo y lugar para ver el estimado";
    return;
  }

  const totalE = base + recargos[lugar];
  estimado.textContent = `Estimado: ₡${totalE.toLocaleString("es-CR")}`;
  console.log(`Estimado: ${tipoSesion} + ${lugar} = ${totalE}`);
}

tipoSesion.addEventListener("change", calcularEstimado);
radiosLugar.forEach((r) => r.addEventListener("change", calcularEstimado));
calcularEstimado();

/* Parte B - Enviar solo con la casilla de acepto marcada */
const casillaAcepto = document.getElementsById("acepto");
const botonEnviar = document.querySelector("#solicitud button[type=submit]");

function actualizarEnvio() {
  botonEnviar.disabled = !casillaAcepto.checked;
  console.log(`Enviar habilitado: ${botonEnviar.disabled}`);
}

casillaAcepto.addEventListener("change", actualizarEnvio);
/* Al cargar apagado */
actualizarEnvio();

/* Reset (boton para limpiar o formulario.reset() de la S12) la casilla se desmarca sin evento change, asi que aqui se apaga el boton a mano */
formulario.addEventListener("reset", () => {
  botonEnviar.disabled = true;
  estimado.textContent = "Elija el tipo y el lugar para ver el estimado";
});