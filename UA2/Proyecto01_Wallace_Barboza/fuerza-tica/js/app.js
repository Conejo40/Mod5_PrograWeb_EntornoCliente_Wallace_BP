// app.js - Gimnasio Fuerza Tica
// Lógica de la página: catálogo, filtro, formulario, historial y ubicación.
// Necesita que registro.js (clase Registro) esté cargado antes.

// ---------- Elementos de la página
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");
const botonUbicar = document.getElementById("ubicar");

// ---------- Datos
const CLAVE_REGISTROS = "fuerza-tica.registros";
const CLAVE_UBICACION = "fuerza-tica.ubicacion";
let catalogo = [];      // planes que vienen del JSON
let registros = [];     // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// Devuelve el nombre visible de cada categoría (con switch)
function nombreCategoria(categoria) {
  switch (categoria) {
    case "cardio":
      return "Cardio";
    case "fuerza":
      return "Fuerza";
    case "baile":
      return "Baile";
    default:
      return "Otra";
  }
}

// ---------- 1. Catálogo (R3 y R4)

// Dibuja la lista de planes según el filtro y actualiza el resumen
function mostrarCatalogo() {
  // a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  // b) destacado = catalogo.find(…) con x.destacado
  // c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  //    crear un <li> con: nombre · categoría · precio
  //    si NO está disponible: classList.add("agotado") y agregar " (agotado)"
  //    si es el destacado: classList.add("destacado") y prepend;
//    si no, append
  // d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  // e) resumen: "N disponibles · promedio ₡X"

  // Planes que se ven según el filtro
  const categoriaElegida = filtro.value;
  const elegidos = catalogo.filter(
    (plan) => categoriaElegida === "todos" || plan.categoria === categoriaElegida
  );

  // Plan recomendado del catálogo
  const destacado = catalogo.find((plan) => plan.destacado);

  // Crear un <li> por cada plan elegido
  listaCatalogo.innerHTML = "";
  for (const plan of elegidos) {
    const li = document.createElement("li");
    li.textContent = `${plan.nombre} · ${nombreCategoria(plan.categoria)} · ${colones(plan.precio)}`;

    if (!plan.disponible) {
      li.classList.add("agotado");
      li.textContent += " (agotado)";
    }

    if (plan === destacado) {
      li.classList.add("destacado");
      // el recomendado va de primero
      listaCatalogo.prepend(li);   
    } else {
      listaCatalogo.append(li);
    }
  }

  // Resumen de los disponibles que se ven: cantidad y promedio
  const disponibles = elegidos.filter((plan) => plan.disponible);
  const suma = disponibles.reduce((acumulado, plan) => acumulado + plan.precio, 0);
  const promedio = disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0;

  // Texto del resumen
  resumenCatalogo.textContent = `${disponibles.length} disponibles · promedio ${colones(promedio)}`;
}

// Llena el select del formulario con los planes disponibles
function llenarSelect() {
  // Por cada disponible: crear <option> con value = codigo
  // y texto = nombre (precio)

  selItem.innerHTML = "";
  const disponibles = catalogo.filter((plan) => plan.disponible);
  for (const plan of disponibles) {
    const opcion = document.createElement("option");
    opcion.value = plan.codigo;
    opcion.textContent = `${plan.nombre} (${colones(plan.precio)})`;
    selItem.append(opcion);
  }
}

// ---------- 2. Formulario

// Crea un Registro con los datos que hay en el formulario
// (devuelve null si todavía no hay un plan elegido)
function registroDelFormulario() {
  // Buscar el item elegido con find (codigo === selItem.value)
  // return new Registro(nombre sin espacios, item, cantidad, extra.checked)
  const itemElegido = catalogo.find((plan) => plan.codigo === selItem.value);
  if (!itemElegido) {
    return null;
  }
  return new Registro(cliente.value.trim(), itemElegido, cantidad.value, extra.checked);
}

// Valida el formulario, marca errores, activa/desactiva el botón
// y actualiza el total estimado
function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  // enviar.disabled = … (apagado si algo no está bien)
  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()

  const nombre = cliente.value.trim();
  const nombreOk = nombre.length >= 3;
  const cantidadOk = Number(cantidad.value) >= 1;

  // En rojo solo si escribió algo, pero es muy corto
  cliente.classList.toggle("error", nombre.length > 0 && !nombreOk);

  const registro = registroDelFormulario();
  enviar.disabled = !(nombreOk && cantidadOk && registro);

  const totalEstimado = registro && cantidadOk ? registro.total() : 0;
  estimado.textContent = `Total estimado: ${colones(totalEstimado)}`;
}

// Pista: addEventListener "input" en cliente y cantidad;
// "change" en item, extra y filtro

// Eventos: revisar en vivo al escribir o cambiar opciones
cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);
filtro.addEventListener("change", mostrarCatalogo);

// ---------- 3. Historial

// Dibuja la lista de inscripciones guardadas
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()

  listaRegistros.innerHTML = "";
  for (const registro of registros) {
    const li = document.createElement("li");
    li.textContent = registro.resumen();
    listaRegistros.append(li);
  }
}

// Guarda el vector de registros en localStorage
function guardarRegistros() {
  // localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))

  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

// Lee los registros guardados y los vuelve a crear como objetos Registro
function cargarRegistros() {
  // getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)

  const texto = localStorage.getItem(CLAVE_REGISTROS);
  if (texto === null) {
    return;
  }
  const datos = JSON.parse(texto);
  registros = datos.map(
    (d) => new Registro(d.cliente, d.item, d.cantidad, d.extra, d.fecha)
  );
}

// Pista: evento "submit" del formulario: preventDefault, crear, push,
// guardar, mostrar, reset y revisarFormulario()

// Al enviar: crear la inscripción, guardarla, mostrarla y limpiar
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nuevo = registroDelFormulario();
  if (!nuevo || enviar.disabled) {
    return;
  }
  registros.push(nuevo);
  guardarRegistros();
  mostrarRegistros();
  formulario.reset();
  revisarFormulario();   // el botón vuelve a quedar deshabilitado
});

// ---------- 4. Geolocalización

// Muestra una ubicación guardada (lat, lng, fecha)
function mostrarUbicacion(u) {
  // "Ubicación guardada: lat, lng · fecha"

  const fechaTexto = new Date(u.fecha).toLocaleString("es-CR");
  textoUbicacion.textContent = `Ubicación guardada: ${u.lat}, ${u.lng} · ${fechaTexto}`;
}

// Pista: click en #ubicar: revisar "geolocation" in navigator,
// getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha },
// setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.

// Al hacer clic: pedir la ubicación y guardarla
botonUbicar.addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "Este navegador no permite obtener la ubicación.";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    // Éxito: guardar con 4 decimales y la fecha actual
    (posicion) => {
      const ubicacion = {
        lat: Number(posicion.coords.latitude.toFixed(4)),
        lng: Number(posicion.coords.longitude.toFixed(4)),
        fecha: new Date().toISOString(),
      };
      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(ubicacion));
      mostrarUbicacion(ubicacion);
    },
    // Error: mostrar el mensaje
    (error) => {
      textoUbicacion.textContent = `No se pudo ubicar: ${error.message}`;
    }
  );
});

// ---------- Inicio
// a) Si hay ubicación guardada, mostrarla
// b) cargarRegistros() y mostrarRegistros()
// c) fetch("data/planes.json") → respuesta.json() →
//    catalogo = datos.planes;
//    mostrarCatalogo(); llenarSelect(); revisarFormulario();

// Si hay ubicación guardada, mostrarla
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada !== null) {
  mostrarUbicacion(JSON.parse(ubicacionGuardada));
}

// Historial guardado
cargarRegistros();
mostrarRegistros();

// Catálogo desde el JSON
fetch("data/planes.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    catalogo = datos.planes;
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  })
  .catch((error) => {
    resumenCatalogo.textContent = "No se pudieron cargar los planes.";
    console.error(error);
  });