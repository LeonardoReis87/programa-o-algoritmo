function adicionar() {
    const textoTarefa = document.getElementById("tarefa").value;
    const lista = document.getElementById("lista");
    
    const novoItem = document.createElement("li");
    novoItem.textContent = textoTarefa;
    lista.appendChild(novoItem);
    
    document.getElementById("tarefa").value = "";
}