function validar() {
    const usuario = document.getElementById("usuario").value;
    const mensagem = document.getElementById("mensagem");
    
    if (usuario === "") {
        mensagem.textContent = "Digite um usuário!";
        mensagem.style.color = "red";
    } else {
        mensagem.textContent = "Login realizado com sucesso!";
        mensagem.style.color = "green";
    }
}