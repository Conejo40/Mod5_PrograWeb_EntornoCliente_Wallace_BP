/* Vista.js - es la que muestra los datos en pantalla */

class VistaGrupo {
  /* Muestra el grupo del modelo */
  mostrar(grupo) {
    console.log(`${grupo.taller} - ${grupo.ocupados()} de 8`);

    /* muestra el nombre y las personas del taller */
    grupo.lista.forEach((g) => {console.log(`${g.nombre}: ${g.personas}`);});
  }

  /* Metodo que muestra un console.error */
  error(texto) {
    console.log(texto);
  }
}