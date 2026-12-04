// controlador.js - CONTROLADOR: recibe la accion y coorrdina

class ControladorReservas {
  constructor(modelo, vista) {
    //recibe los objetos
    this.modelo = modelo; //guarda las dos parte en una propiedad
    this.vista = vista;
  }
  reservar(cliente, servicio, precio) {
    const nueva = new Reseva(cliente, servicio, precio); //crea una instancia y usa la clase modelo
    if (!this.modelo.agregar(nueva)) {
      // ! no logico, invierte el boolean
      this.vista.error(`Precio inválido para ${cliente}`);
      //S13 si no hubo error. validar la reserva
    } else {
      //borrar aviso anterio
      this.vista.limpiarAviso();
    }
  }

  actualizar() {
    //usa las dos partes Toma los datos de modelo y los entraga a vista
    this.vista.mostrar(this.modelo.lista);
    this.vista.mostrarIngresos(this.modelo.ingresos());
  }

  //NUEVO S15 Guardar: el vector del modelo, con texto JSON
  //mentodo guardar
  guardar() {
    //stringify para convertor el vector de objetos a texto
    const texto = JSON.stringify(this.modelo.lista);
    //guardar en localStorage la clave y su texto
    localStorage.setItem("luzclara.reservas", texto);
    //cuantas claves se guardaron
    console.log(`Guardadas: ${this.modelo.lista.length} reservas`);
  }

  //Las nuevas guardadas remplazan a las de inicio
  //nuevo metodo
  cargar() {
    const texto = localStorage.getItem("luzclara.reservas");
    //validar por si no hay nada
    if (texto === null) return false; //nada todavía
    //tener objetos
    const datos = JSON.parse(texto);
    //vaciar el modelo para no duplicar datos
    this.modelo.lista = []; //vacia el MODELO
    datos.forEach((r) => this.reservar(r.cliente, r.servicio, r.precio));
    return true;
  }
}