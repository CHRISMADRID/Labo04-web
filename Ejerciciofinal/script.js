function problemasDias() {
  let etq = document.getElementById("etiqueta");
  let dia = etq.value.trim().toLowerCase();
  let p = document.getElementById("p");
  let msg;

  switch (dia) {
    case "lunes":
      msg = "Los Lunes debo atender un cliente especifico.";
      break;
    case "martes":
      msg = "Los Martes visito una agencia fuera de la ciudad.";
      break;
    case "miercoles": 
      msg = "Los Miercoles debo llevar a mi hija al ballet.";
      break;
    case "jueves":
      msg = "Los Jueves debo priorizar entregas de desarrollo.";
      break;
    case "viernes":
      msg = "Los Viernes debo atender problemas de manera remota.";
      break;
    case "sabado":
      msg = "Los Sabados debo hacer lo que mi esposa quiera.";
      break;
  }

  p.innerText = msg;
}
