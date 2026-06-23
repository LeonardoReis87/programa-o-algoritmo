const pessoas = [
  { nome: "Mariana", idade: 25 },
  { nome: "Gabriel", idade: 16 },
  { nome: "Roberto", idade: 42 },
  { nome: "Amanda", idade: 12 }
];

function maioresDeIdade() {
  let adultos = [];
  for (let i = 0; i < pessoas.length; i++) {
    if (pessoas[i].idade >= 18) {
      adultos.push(pessoas[i]);
    }
  }
  console.log(adultos)
} maioresDeIdade()