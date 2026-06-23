const listaProdutos = [
  { nome: "Teclado", preco: 120 },
  { nome: "Mouse Pad", preco: 35 },
  { nome: "Fone de Ouvido", preco: 80 },
  { nome: "Caneta", preco: 5 }
];

function filtrarProdutos() {
  const resultado = [];
  
  for (let i = 0; i < listaProdutos.length; i++) {
    if (listaProdutos[i].preco > 50) {
      resultado[resultado.length] = listaProdutos[i]; 
    }
  }
  return resultado;
}

console.log(filtrarProdutos(listaProdutos));