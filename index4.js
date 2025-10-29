let codigo = prompt("Ingrese un codigo de 5 digitos alfanumerico que el primer digito sea una letra y los otros seran numeros para saber su zona en el estadio  : ")


if (/^[a-zA-Z]\d{4}$/.test(codigo)) {
  let letra = codigo.charAt(0).toLowerCase();

  switch(letra) {
    case "o":
      alert("Bienvenido, dirijase a la Zona oriental");
      break;
    case "p":
      alert("Bienvenido, dirijase a la Zona occidental");
      break;
    case "n":
      alert("Bienvenido, dirijase a la Zona norte");
      break;
    case "s":
      alert("Bienvenido, dirijase a la Zona sur");
      break;
    default:
      alert("Bienvenido, dirijase a la Codigo erroneo")
  }
} else {
  alert("Código inválido. Por favor verifique e intente nuevamente.");
}