let points = 100;

let idUser = prompt("Ingrese el numero de su cedula para registrarlo en la tienda : ");

while(true) {
    let option = parseInt(prompt("Seleccione  ( 1 / 2) \n 1 : ingresar el valor de su compra. \n 2 : salir."));

    switch(option) {
        case 1:
            let money = parseFloat(prompt("Ingrese el valor de su compra  en pesos colombianos : "));

            if (money <= 100000) {
                points += 100
                alert("Por su compra de " + money + " obtuvo 100 puntos para un total de " + points)
            } else if (money > 100000 && money <= 500000) {
                points += 250;
                alert("Por su compra de " + money + " obtuvo 250 puntos para un total de " + points)
            } else if (money > 500000) {
                points += 400;
                alert("Por su compra de " + money + " obtuvo 400 puntos para un total de " + points)
                let descuento = money * 0.2;
                alert("¡Felicidades! Tienes un descuento pendiente de " + descuento + " para tu próxima compra (20%).")
            }
        break;
        case 2:
            alert("Saliste del programa.")
        break;
        default:
            alert("Error, opcion invalida.")
    }
    if (option === 2) {
    break;
}
}