const carrinho = [
  { nome: "Camiseta", quantidade: 2, preco: 49.90 },
  { nome: "Calça Jeans", quantidade: 1, preco: 119.90 },
  { nome: "Meia", quantidade: 3, preco: 15.00 }
];

function calcularTotalCarrinho() {
  let total = 0;
  for (let i = 0; i < carrinho.length; i++) {
    total += carrinho[i].quantidade * carrinho[i].preco;
  }
  console.log(total)
} calcularTotalCarrinho()

