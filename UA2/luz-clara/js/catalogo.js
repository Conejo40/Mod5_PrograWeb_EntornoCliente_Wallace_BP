/* catalogo.js - Catálogo de un JSON, con fech y metodos de vectores */

/* select del filtro para leer el value y escuchar el change */
const filtro = document.getElementById("filtro");

/* accedemos a la info del ul (la lista) */
const listCat = document.getElementById("lista-catalogo");

/* accedemos a la info del p de cargando servicios... */
const resumenCat = document.getElementById("resumen-catalogo");

/* vector vacio para llenarlo luego. Guarda los servicios cuando vengan del JSON */
let catalogo = [];

/* Dibuja o crea los servicios disponibles de la categoria elegida */
function mostrarCatalogo() {
  const elegidos = catalogo

    /* solo los elegidos con filter */
    .filter((s) => s.disponible) /* solo disponibles */
    .filter((s) => filtro.value === "todos" || s.categoria === filtro.value) /* solo la categoria */

    /* Ordenar precio del más barato al más caro  */
    .sort((a, b) => a.precio - b.precio)

  /* Limpiar lista para no acumular al cambiar el filtro */
  listCat.innerHTML = "";

   /* crear <li> por servicio */
  elegidos.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = `${s.nombre} . ¢${s.precio.toLocaleString("es-CR")}`;
    listCat.append(li);
  });

   /* por aca revision de errores */
   /* reduce para sacar la suma de precios y promedio */
   const suma = elegidos.reduce((total, s) => total + s.precio, 0);

   /* promedio redondeado */
   const promedio = Math.round(suma / elegidos.length);

   /* Promedio con el formato en colones */
   const prom = promedio.toLocaleString("es-CR");
   const n = elegidos.length;

   resumenCat.textContent = `${n} servicios . Promedio ${prom}`;

   /* id mostrados para comprobar en consola */
   const ids = elegidos.map((s) => s.id).join(" , ");
   console.log(`Filtro ${filtro.value}: ${ids}`);
   
}

/* fech: pide archivos JSON; then: dice que hacer cuando llegue el JSON*/
fetch("data/servicios.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    /* llenamos el catalogo[] */
    catalogo = datos.servicios; /* el vector dentro de objeto */
    console.log(`Servicios recibidos: ${catalogo.length}`);
    /* llamo a la funcion */
    mostrarCatalogo();
  });

  /* filtrar en vivo */
  filtro.addEventListener("change", mostrarCatalogo);