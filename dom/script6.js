function mostrarNome() {
    const nomeDigitado = document.getElementById("nome").value;
    const resultado = document.getElementById("resultado");
    resultado.textContent = `Olá, ${nomeDigitado}!`;
}