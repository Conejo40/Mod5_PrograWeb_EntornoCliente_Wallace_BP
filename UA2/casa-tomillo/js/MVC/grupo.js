/* grupo.js - Arranque ponemos en funcionamineto la aplicacion. */

/* creamos el modelo con el nombre del taller */
const modelo = new Grupo("Masa madre");

/* Creamos la vista */
const vista = new VistaGrupo();

/* Creamos el controlador y le entregamos el modelo y la vista */
const controlador = new ControladorGrupo(modelo, vista);

/* Realizamos las inscripciones */
controlador.inscribir("Marta Solís", 3);
controlador.inscribir("Jorge Vega", 4);
controlador.inscribir("Elena Ruiz", 2);

/* Mostramos el resultado final */
controlador.actualizar();