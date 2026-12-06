/* controlador.js - es el que conecta el modelo con la vista */

class ControladorGrupo {
  constructor(modelo, vista) {
   this.modelo = modelo;
   this.vista = vista; 
  }

  inscribir(nombre, personas) {
    /* crea nueva inscripcion = nombre y personas */
    const nuevaInscripcion = new Inscripcion(nombre, personas);

    /* agrega la nueva inscripcion a la lista */
    const aceptada = this.modelo.agregar(nuevaInscripcion);

    /* no la acepta y muestra el mensaje: No hay cupo */
    if (!aceptada) {
      this.vista.error(`No hay cupo para ${nombre} (${personas})`)
    }
  }

  /* muestra el modelo actualizado */
  actualizar() {
    this.vista.mostrar(this.modelo)
  }
}