// app.js - Gimnasio Fuerza Tica (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página (YA ESTÁN LISTOS)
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

// ---------- Datos
const CLAVE_REGISTROS = "fuerza-tica.registros";
const CLAVE_UBICACION = "fuerza-tica.ubicacion";
let catalogo = [];      // se llena con el JSON
let registros = [];     // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// switch: devuelve el nombre visible de cada categoría
function nombreCategoria(categoria) {
  // Pista: switch (categoria) {
  //   case "cardio": return "Cardio"; … default: … }
  switch (categoria) {
    case "cardio":
      return "Cardio";
    case "fuerza":
      return "Fuerza";
    case "baile":
      return "Baile";
    default:
      return "Otra categoria";
  }
}

// ---------- 1. Catálogo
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

  /* filtramos las opciones del catalogo segun la condicion  */
  const elegidos = catalogo.filter((plan) => {
    filtro.value === "todos" || plan.categoria === filtro.value
  })

  /* encontramos el plan destacado con find */
  const destacado = catalogo.find((plan) => plan.destacado);

  /* vaciamos la lista para que no tenga errores */
  listaCatalogo.innerHTML = "";

  /* creamos un <li> por cada plan elegido */
  for (const plan of elegidos) {
    /* creamos la etiqueta <li> */
    const li = document.createElement("li");

    /* le agregamos el texto */
    li.textContent = `${plan.nombre} · ${nombreCategoria(plan.categoria)} · ${colones(plan.precio)}`;

    /* si no esta disponible */
    if (!plan.disponible) {
      /* le ponemos la clase "agotado" */
      li.classList.add("agotado");

      /* le agramos el texto de agotado */
      li.textContent += " (agotado)";
    }

    /* lo mismo con el paso anterior solo que con el destacado */
    if (plan === destacado) {
      li.classList.add("destacado");
      /* se agrega al inicio */
      listaCatalogo.prepend(li)
    } else {
      /* se agrega al final */
      listaCatalogo.append(li)
    }

    /* calculos de los precios y promedio */
    const disponibles = elegidos.filter((plan) => {plan.disponible});
    const suma = disponibles.reduce((acumulado, plan) => acumulado + plan.precio, 0);
    const promedio = disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0;

    /* resumen */
    resumenCatalogo.textContent = `${disponibles.length} disponibles · promedio ${colones(promedio)}`;
  }
}

function llenarSelect() {
  // Por cada disponible: crear <option> con value = codigo
  // y texto = nombre (precio)

  /* vaciamos la lista */
  selItem.innerHTML = "";
  const disponibles = catalogo.filter((plan) => plan.disponible);
  for (const plan of disponibles) {
    /* se crea una <option> por cada value disponible */
    const opcion = document.createElement("option");

    /* le agragamos el texto a la opcion */
    opcion.textContent = `${plan.nombre} (${colones(plan.precio)})`;

    /* el codigo se convierte en el value */
    opcion.value = plan.codigo;

    /* agregamos la opcion al html */
    selItem.append(opcion);
  }
}

// ---------- 2. Formulario
function registroDelFormulario() {
  // Buscar el item elegido con find (codigo === selItem.value)
  // return new Registro(nombre sin espacios, item, cantidad, extra.checked)

  /* buscamos el item elegido */
  const itemElegido = catalogo.find((servicio) =>
    servicio.codigo === selItem.value
  );

  /* si aún no hay servicio seleccionado, devolvemos null para evitar errores */
  if (!itemElegido) {
    return null;
  }

  /* trim elimina espacios sobrantes del nombre antes de crear la cita. */
  return new Registro(
    cliente.value.trim(),
    itemElegido,
    cantidad.value,
    extra.checked
  );
}

function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  // enviar.disabled = … (apagado si algo no está bien)
  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()

  /* validamos que todo el formmulario este bien */
  const nombreLimpio = cliente.value.trim();
  const nombreOk = nombreLimpio.length >= 3;

  /* se evalua que la cantidad sea la correcta */
  const cantidadOk = Number(cantidad.value) >= 1;

  /* apaga el boton si los datos no son correctos */
  enviar.disabled = !(nombreOk && cantidadOk && catalogo.length > 0 && selItem.value);

  /* evalua si el nombre es muy corto y da error */
  cliente.classList.toggle("error", nombreLimpio.length > 0 && !nombreOk);
}

// Pista: addEventListener "input" en cliente y cantidad;
// "change" en item, extra y filtro

/* se revisar el formulario cada vez que el usuario escribe el nombre o la cantidad */
cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);

/* se ejecutan cuando cambian el servicio o el extra */
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);

/* cuando pasa algo en el filtro de actualiza el catalogo */
filtro.addEventListener("change", mostrarCatalogo);


// ---------- 3. Historial
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()

  /* vaciamos la lista */
  listaRegistros.innerHTML = "";

  for (const registro of registros) {
    /* creamos un <li> por cada registro */
    const li = document.createElement(li);

    /* agregamos el contenido del resumen a la etiqueta */
    li.textContent = registro.resumen();

    /* agregamos el registro a la lista */
    listaRegistros.append(elemento);
  }
}

function guardarRegistros() {
  // localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))

  /* guarda los registros en el local storage */
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

function cargarRegistros() {
  // getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
  const datosGuardados = localStorage.getItem(CLAVE_REGISTROS);
  if (datosGuardados === null) {
    registros = [];
    return;
  }

  /* lo hacemos en un try catch por si hay algun error al cargar los datos */
  try {
    const datos = JSON.parse(datosGuardados);
    registros = datos.map((dato) => 
      new Registro(
        dato.cliente,
        dato.item,
        dato.cantidad, 
        dato.extra, 
        dato.fecha
      )
      );
  } catch (error) {
    /* atrapamos el error para que la pagina siga trabajando  */
    console.error("Ha occurido un error al cargar los datos", error);
    
    /* se vacia la lista de registros */
    registros = [];
  }
}

// Pista: evento "submit" del formulario: preventDefault, crear, push,
// guardar, mostrar, reset y revisarFormulario()

/* usamos el evento "submit" para evitar recargar la pagina y que se realice la inscripcion */
enviar.addEventListener("submit", (evento) => {
  /* este evita que se haga la accion predefinida (recargar la pagina) */
  evento.preventDefault();

  /* revisamos que todo la informacion este bien */
  revisarFormulario();
  if (enviar.disabled) {
    return;
  }

  /* creamos el nuevo objeto */
  const nuevoRegistro = registroDelFormulario();

  /* con push agregamos el nuevo registro al final del arreglo */
  registros.push(nuevoRegistro);

  /* guardamos y mostramo los registos */
  guardarRegistros();
  mostrarRegistros();

  /* usamos el reset para devolvel el formulario como estaba */
  formulario.reset();

  /* por ultimo hacemos una reviso de estado */
  revisarFormulario();
})

// ---------- 4. Geolocalización
function mostrarUbicacion(u) {
  // "Ubicación guardada: lat, lng · fecha"
  /* la fecha */
  const fechaFormateada = new Date(ubicacion.fecha).toLocaleString("es-CR");

  /* la ubicacion */
  textoUbicacion.textContent = `Ubicación guardada: ${ubicacion.lat}, ${ubicacion.lng} · ${fechaFormateada}`;
}

// Pista: click en #ubicar: revisar "geolocation" in navigator,
// getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha },
// setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.

/*  */
botonUbicar.addEventListener("click", () => {

})

// ---------- Inicio
// a) Si hay ubicación guardada, mostrarla
// b) cargarRegistros() y mostrarRegistros()
// c) fetch("data/planes.json") → respuesta.json() →
//    catalogo = datos.planes;
//    mostrarCatalogo(); llenarSelect(); revisarFormulario();
