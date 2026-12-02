/* Curso.js - Ejercicio 2 · Clase Curso */

/* este es el molde para crear los objetos mas adelante */
class curso {
  constructor(nombre, precio, vacantes) {
    this.nombre = nombre;
    this.precio = precio;
    this.vacantes = vacantes
  }

  inscribir(cantidad) {
    if (cantidad > this.vacantes) {
      return console.log(`Solo quedan ${this.vacantes} cupos`);
      
    } else {
      this.vacantes -= cantidad;
      return console.log(`Inscritas ${cantidad}. Quedan ${this.vacantes}`);

    }
  }

  resumen() {
    console.log(`${this.nombre} · ₡${enColones(this.precio)} · ${this.vacantes}`);
  }

}

const masaMadre = new curso("Panadería · Masa madre", 95000, 8);
masaMadre.resumen();
masaMadre.inscribir(2);

const tartas = new curso("Repostería · Tartas", 82000, 3);
tartas.inscribir(5);
tartas.inscribir(3);
tartas.resumen()