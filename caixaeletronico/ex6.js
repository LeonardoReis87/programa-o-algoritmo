const biblioteca = [
  { titulo: "O Hobbit", autor: "Tolkien", ano: 1937 },
  { titulo: "O Homem de Giz", autor: "seila", ano: 2011 },
  { titulo: "Admirável Mundo Novo", autor: "Huxley", ano: 2032 },
  { titulo: "Pequeno Princie", autor: "Antoine de Saint-Exupéry", ano: 1943 }
];

function livrosNovos(livros) {
  let filtrados = [];
  for (let i = 0; i < livros.length; i++) {
    if (livros[i].ano > 2010) {
     filtrados.push(livros[i]);
    }
  }
  return filtrados;
}

console.log(livrosNovos(biblioteca));