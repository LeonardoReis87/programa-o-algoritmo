const sistemaEscolar = {
  nomeDoAluno: "Leonardo",
  notas: [4, 8, 8, 10],
  
calcularMediaGeral() {
    let soma = 0;

    for (let i = 0; i < sistemaEscolar.notas.length; i++) {
      soma += sistemaEscolar.notas[i];
    }
    
    return soma / sistemaEscolar.notas.length;
  }
};

const mediaFinal = sistemaEscolar.calcularMediaGeral();
console.log(mediaFinal);