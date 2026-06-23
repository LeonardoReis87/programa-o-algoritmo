function somar() {
    const numero1 = Number(document.getElementById("n1").value);
    const numero2 = Number(document.getElementById("n2").value);
    const resultado = document.getElementById("resultado");
    
    const soma = numero1 + numero2;
    resultado.textContent = `Resultado: ${soma}`;
}