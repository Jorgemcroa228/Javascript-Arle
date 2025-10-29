let suscripcion = prompt("Escoja la suscripcion a su revista de interes : Dinero, National Geographic, American Journal");
let operator = prompt("Eres operador Claro");
let valor = prompt("Escoja el tiempo de suscripcion : 3 meses, 6 meses, 1 año");

if (suscripcion == "dinero") {
    if (operator == "si") {
        let three = 6;
        let six = 11;
        let year = 20;
        if (valor == "3 meses") {
            let newPrice = three - 0.05;
        alert(" el valor de sus ususcripcion por " + valor + " es de : " + newPrice)
    } else if (valor == "6 meses") {
        let secondPrice = six - 0.05;
        alert(" el valor de sus ususcripcion por " + valor + " es de : " + secondPrice)
    } else if (valor == "1 año") {
        let thirdPrice = year - 0.05;
        alert(" el valor de sus ususcripcion por " + valor + " es de : " + thirdPrice)
    }
    } else if (operator = "no") {
        if (valor == "3 meses") {
        alert(" el valor de sus ususcripcion por " + valor + " es de 6 USD")
    } else if (valor == "6 meses") {
        alert(" el valor de sus ususcripcion por " + valor + " es de 11 USD")
    } else if (valor == "1 año") {
        alert(" el valor de sus ususcripcion por " + valor + " es de 20 USD")
    } else {
        alert("Marcacion erronea");
    }
    }
} else if (suscripcion == "national geographic") {
    if (operator == "si") {
        if (valor == "3 meses") {
            three = 10 - 0.05;
        alert(" el valor de sus ususcripcion por " + valor + " es de : " + three)
    } else if (valor == "6 meses") {
        six = 13 - 0.05;
        alert(" el valor de sus ususcripcion por " + (valor - 0.5) + " es de " + six)
    } else if (valor == "1 año") {
        year = 22 - 0.05
        alert(" el valor de sus ususcripcion por " + (valor - 0.5) + " es de " + year)
    }
    } else if (operator == "no") {
        if (valor == "3 meses") {
        alert(" el valor de sus ususcripcion por " + valor + " es de 11 USD")
    } else if (valor == "6 meses") {
        alert(" el valor de sus ususcripcion por " + valor + " es de 13 USD")
    } else if (valor == "1 año") {
        alert(" el valor de sus ususcripcion por " + valor + " es de 22 USD")
    }
    } else {
        alert("Marcacion erronea");
    }
} else if (suscripcion == "american journal") {
    if (operator == "si") {
        if (valor == "3 meses") {
            three = 12 - 0.05;
        alert(" el valor de sus ususcripcion por " + valor + " es de " + three)
    } else if (valor == "6 meses") {
        six = 18 - 0.05;
        alert(" el valor de sus ususcripcion por " + valor + " es de " + six)
    } else if (valor == "1 año") {
        year = 30 - 0.05;
        alert(" el valor de sus ususcripcion por " + valor + " es de " + year)
    }
    } else if (operator == "no") {
        if (valor == "3 meses") {
        alert(" el valor de sus ususcripcion por " + valor + " es de 12 USD")
    } else if (valor == "6 meses") {
        alert(" el valor de sus ususcripcion por " + valor + " es de 18 USD")
    } else if (valor == "1 año") {
        alert(" el valor de sus ususcripcion por " + valor + " es de 30 USD")
    }
    } else {
        alert("Marcacion erronea")
    }
} else {
    alert("valor no valido");
}