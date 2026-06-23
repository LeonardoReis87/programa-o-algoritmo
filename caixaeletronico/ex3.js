let notas = [3, 5 , 7, 10];

function calcularMedia() {
  let soma = 0;
  for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
  }
  console.log(soma / notas.length);
}

calcularMedia(); 