while(true) {
    let opcion = parseInt(prompt("Seleccione : \n1 para recargar \n2 para salir"));
    
    switch(opcion) {
        case 1:
            let opcionRecarga = prompt("Seleccione (Recarga de saldo / Paquete)").trim().toLowerCase();

            if (opcionRecarga === "recarga de saldo") {
                let valorRecarga = parseInt(prompt("Digite el valor a recaragar : "));

                if (valorRecarga > 10000){
                    alert("Recarga exitosa.");
                } else {
                    alert("El valor de la recarga debe ser mayor a 10000")
                }
            } else if (opcionRecarga === "paquete") {
                let operador = prompt("Eliga el operador : (Claro, Tigo, Movistar)").trim().toLowerCase();

                if(operador === "claro") {
                    let tipoPaqueteC = prompt("Digite el codigo del paquete : \n  CV 12000 \n  CA 20000").trim().toLowerCase();
                    if (tipoPaqueteC === "cv") {
                        alert("Su paquete CV por 12000 fue intalado correctamente.");
                    } else if (tipoPaqueteC === "ca") {
                        alert("Su paquete CA por 20000 fue intalado correctamente.");
                    } else {
                        alert("Codigo incorrecto.")
                    }
                } else if (operador === "tigo") {
                    let tipoPaqueteT = prompt("Digite el codigo del paquete : \n  TA 22000 \n  TB 30000").trim().toLowerCase();
                    if (tipoPaqueteT === "ta") {
                        alert("Su paquete TA por 22000 fue intalado correctamente.");
                    } else if (tipoPaqueteT === "tb") {
                        alert("Su paquete TB por 30000 fue intalado correctamente.");
                    } else {
                        alert("Codigo incorrecto.")
                    }
                } else if (operador === "movistar") {
                    alert("Paquetes suspendidos.")
                } else {
                alert("Operador incorrecto.")
                }
            } else {
                alert("Opcion invalida.")
            }
        break;
        case 2:
            alert("Saliste del programa.")
        break;
        default:
            alert("Opcion invalida.")
    }

    if (opcion === 2) {
        break;
    }
}