let estadoSemaforo = prompt("desea encender o apagar el semaforo : ");

if (estadoSemaforo == "encender") {
  let colorSemaforo = prompt("Eliga el color en el que deba estar el semaforo :  verde, amarillo, rojo : ");

  switch(colorSemaforo) {
    case "verde":
      alert("Puede avanzar");
      break;
    case "amarillo":
      alert("Precaucion");
      break;
    case "rojo":
      alert("Detengase")
      break;
    default :
    alert("Fallo en el dispositivo");
  }
} else if (estadoSemaforo == "apagar") {
  alert("Semaforo apagado");
} else {
  alert("Opcion erronea");
}