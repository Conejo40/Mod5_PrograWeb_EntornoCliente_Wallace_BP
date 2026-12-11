// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 2500;          // Toalla y casillero
const CANTIDAD_DESCUENTO = 3;      // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 15;   // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    // Guarde los cinco datos en this. Pistas:

    /* hacemos el molde de objetos */
    this.cliente = cliente;
    /* item contiene el JSON */
    this.item = item;
    // cantidad llega como texto → Number(cantidad)
    this.cantidad = cantidad;
    this.extra = extra;
    // fecha: si no viene, new Date().toISOString()
    this.fecha = fecha || new Date().toISOString();
  }

  subtotal() {
    // precio del item × cantidad
    return this.item.precio * this.cantidad;
  }

  descuento() {
    // if: cantidad >= CANTIDAD_DESCUENTO →
    //     subtotal × PORCENTAJE / 100 (redondeado)
    // si no, 0

    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO / 100);
    }

    return 0;
  }

  total() {
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    const costoExtra = this.extra ? PRECIO_EXTRA : 0;
    return this.subtotal() - this.descuento() + costoExtra;
  }

  resumen() {
    // "cliente · cantidad × nombre · ₡total · fecha"
    // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    const totalFormateado = this.total().toLocaleString("es-CR");
    const fechaFormateada = new Date(this.fecha).toLocaleDateString("es-CR");

    return `${this.cliente} · ${this.cantidad} × ${this.item.nombre} · ₡${totalFormateado} · ${fechaFormateada}`;
  }
  
}
