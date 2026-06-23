let contaBancaria = {
    agencia: "1234",
    conta: "56789-0",
    senha: "abcd",
    saldo: 480,
    historicoOperacoes: ""
}

function validarAcesso(agencia, conta, senha) {
    if (agencia === contaBancaria.agencia) {
        if (conta === contaBancaria.conta) {
            if (senha === contaBancaria.senha) {
                console.log("Acesso permitido");
                return true;
            }
        }
    }
    else {
        console.log("Acesso negado");
        return false;
    }

}
function mostrarSaldo() {
    console.log(`Saldo: R$ ${contaBancaria.saldo}`)
}

function realizarSaque(valorSaque) {
    if (valorSaque > contaBancaria.saldo) {
        console.log("Saque recusado")
    } else {
        contaBancaria.saldo = contaBancaria.saldo - valorSaque;
        contaBancaria.historicoOperacoes = contaBancaria.historicoOperacoes + `Saque de R$ ${valorSaque}\n`

        console.log(`Saque de R$ ${valorSaque} realizado`)
        console.log("Cédulas entregues:")

        let restante = valorSaque

        let notas100 = 0
        while (restante >= 100) {
            notas100 = notas100 + 1
            restante = restante - 100
        }
        if (notas100 > 0) {
            console.log(`${notas100} nota de R$ 100`)
        }

        let notas50 = 0
        while (restante >= 50) {
            notas50 = notas50 + 1
            restante = restante - 50
        }
        if (notas50 > 0) {
            console.log(`${notas50} nota de R$ 50`)
        }

        let notas20 = 0
        while (restante >= 20) {
            notas20 = notas20 + 1
            restante = restante - 20
        }
        if (notas20 > 0) {
            console.log(`${notas20} nota de R$ 20`)
        }

        let notas10 = 0
        while (restante >= 10) {
            notas10 = notas10 + 1
            restante = restante - 10
        }
        if (notas10 > 0) {
            console.log(`${notas10} nota de R$ 10`)
        }
    }
}

validarAcesso("1234", "56789-0", "abcd");
mostrarSaldo();
realizarSaque(380);
mostrarSaldo();
console.log(`Histórico: ${contaBancaria.historicoOperacoes}`);