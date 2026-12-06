/* Vista.js - es la que muestra los datos en pantalla */

class VistaGrupo {
  /* Muestra el grupo del modelo */
  mostrar(grupo) {
    /* accedemos a la info de ul */
    const ul = document.getElementById("lista-grupo");
    /* aqui vaciamos la lista */
    ul.innerHTML = "";

    /* creamos la lista de ul */
    grupo.lista.forEach((g) => {
      /* creamos la etiqueta li dentro de ul  */
      const li = document.createElement("li");
      
      /* agregamos el texto al los li  */
      li.textContent = `${g.nombre} ${g.personas}`;
      
      /* ponemos las persona en negrita */
      li.innerHTML = `${g.nombre} <strong>${g.personas}</strong>`;

      /* agregamos los li al html */
      ul.append(li);
    });

    console.log(`${grupo.taller} - ${grupo.ocupados()} de 8`);

    /* muestra el nombre y las personas del taller */
    grupo.lista.forEach((g) => {console.log(`${g.nombre}: ${g.personas}`);});
  
    /* se muestra el taller y sus cupos */
    const estado = document.querySelector("#estado-grupo");
    estado.innerHTML = `${grupo.taller} - ${grupo.ocupados()} de 8`;

  }

  /* Metodo que muestra un console.error */
  error(texto) {
    console.log(texto);

    /* esto es para que se vea en la pagina */
    const aviso = document.querySelector("#aviso-grupo");
    aviso.innerHTML = `${texto}`;
  }
}