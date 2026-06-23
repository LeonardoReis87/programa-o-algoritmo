function somar() {
    const contador = document.getElementById("contador");
    let numeroAtual = Number(contador.textContent);
    contador.textContent = numeroAtual + 1;
}