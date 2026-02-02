console.log("calculadora de notas cargada");


  function calcularMedia() {
    let nota1 = parseFloat(prompt("Nota 1:"));
    let nota2 = parseFloat(prompt("Nota 2:"));
    let nota3 = parseFloat(prompt("Nota 3:"));
  }
  let meida = (nota1 + nota2 + nota3) / 3;
  alert("tu media es: "+meida.toFixed(2));

  if(media >= 5) {
    alert("aprobado");
    }else{
      alert("suspenso");
    }
window.onload = calcularMedia;