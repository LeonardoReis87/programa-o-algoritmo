const listaDeProvas = [
  { disciplina: "História", notaTirada: 10 },
  { disciplina: "Física", notaTirada: 6 },
  { disciplina: "Química", notaTirada: 0 }
];

function filtrarAprovados() {
  for (let i = 0; i < listaDeProvas.length; i++) {
    if (listaDeProvas[i].notaTirada >= 6.0) {
      console.log(listaDeProvas[i].disciplina);
    }
  }
}

console.log(filtrarAprovados(listaDeProvas));