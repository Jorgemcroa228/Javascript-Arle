let lavadora = prompt("escoja que tipo de lavado va utilizar Grande = 4000 o pequeña = 3000")
alert("elegiste " + lavadora);

let horas = prompt("escoja cuantas horas va a lavar");
alert("lavara por " + horas + " horas");

if (lavadora == "grande") {
    if (horas >= 10) {
        let total = 4000 * (horas - 0.3);
        alert("el total a pagar es de " + total);
    } else {
        let total = 4000 * horas;
        alert("el total a pagar es de " + total);
    }
} else if (lavadora == "pequeña") {
    if (horas >= 10) {
        let total2 = (3000 * horas) - 0.03;
        alert("el total a pagar es de " + total);
    } else {
        let total2 = 3000 * horas;
        alert("el total a pagar es de " + total2);
    }
} else {
    alert("valor no valido");
}