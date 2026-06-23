const jogadores = [
  { nome: "Arthur", pontos: 450 },
  { nome: "Beatriz", pontos: 980 },
  { nome: "Carlos", pontos: 120 },
  { nome: "Daniela", pontos: 740 }
];

function ordenarRanking(jogadores) {
  for (let i = 0; i < jogadores.length; i++) {
    for (let j = i + 1; j < jogadores.length; j++) {
      
      if (jogadores[j].pontos > jogadores[i].pontos) {
        
        let temp = jogadores[i];
        
        jogadores[i] = jogadores[j];
        jogadores[j] = temp;
      }
    }
  }
 return jogadores
} ordenarRanking(jogadores)