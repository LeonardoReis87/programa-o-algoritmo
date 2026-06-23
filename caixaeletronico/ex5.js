function contarletras(contador) {
  const contagem = {};
  for (let i = 0; i < contador.length; i++) {
    const letra = contador[i];
    if (contagem[letra] === undefined) {
      contagem[letra] = 1;
    } else {
      contagem[letra] += 1;
    }
  }
  return contagem;
}

console.log(contarElementos(["A", "B", "A", "C", "B", "A"]));