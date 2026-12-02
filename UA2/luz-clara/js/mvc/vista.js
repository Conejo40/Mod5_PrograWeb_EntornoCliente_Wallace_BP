// vista.js - VISTA: muestra las reservas dentro de contacto.html (S10)
// MVC: la VISTA no decide nada. Sus métodos los llama el CONTROLADOR
// (controlador.js · método actualizar) con datos del MODELO (modelo.js).
class VistaReservas {
  // mostrar(lista): lo llama el CONTROLADOR en actualizar() así:
  //   this.vista.mostrar(this.modelo.lista)
  // lista = el vector de reservas del MODELO (clase Reservas)
  mostrar(lista) {
    // El <ol id="lista-reservas"> que se agregó a contacto.html
    const ol = document.getElementById("lista-reservas");
    // Vacía el <ol> para no repetir reservas al actualizar
    ol.innerHTML = "";
    // r: cada reserva (objeto Reserva creado en el CONTROLADOR)
    lista.forEach((r) => {
      // Crea un <li> nuevo (todavía fuera de la página)
      const li = document.createElement("li");
      // Su texto: cliente y servicio (propiedades del objeto Reserva)
      li.textContent = `${r.cliente} · ${r.servicio}`;
      // Lo agrega al final del <ol>: ahora se ve en la página
      ol.append(li);
    });
  }
  // mostrarIngresos(monto): lo llama el CONTROLADOR en actualizar():
  //   this.vista.mostrarIngresos(this.modelo.ingresos())
  // monto = lo que calcula el método ingresos() del MODELO
  mostrarIngresos(monto) {
    const p = document.getElementById("ingresos");
    // 113000 → "113 000" (formato de Costa Rica)
    const m = monto.toLocaleString("es-CR");
    // innerHTML porque lleva la etiqueta <strong> (negrita)
    p.innerHTML = `Ingresos: <strong>₡${m}</strong>`;
  }
  // error(texto): lo llama el CONTROLADOR en reservar() cuando el
  // MODELO rechaza la reserva (this.modelo.agregar devolvió false)
  error(texto) {
    const aviso = document.getElementById("aviso-reservas");
    // textContent: solo texto, en la página
    aviso.textContent = texto;
    //pintar de rojo el mensaje de error
    aviso.classList.add("aviso-error"); //S13 estilo por clase
    // y también en rojo en la consola, para quien programa
    console.error(texto);
  }
  //NUEVO (S13) lo llama el CONTROLADOR en reservar() si el modelo aceptó la reserva
  //metodo nuevo lo llama el controlador para borrar el aviso si la reserva es valida
  limpiarAviso() {
    const aviso = document.getElementById("aviso-reservas");
    aviso.textContent = "";
    //quita el rojo y deja aspecto normal
    aviso.classList.remove("aviso-error");
  }
}