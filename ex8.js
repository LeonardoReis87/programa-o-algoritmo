const input = require('readline-sync');
let n1 = input.questionInt('Digite um numero:');
let resp1 = n1 + 20;
let resp2 = n1 + 5;
    if (n1<10) {
        console.log(resp1);
    } if (n1>25) {
        console.log('O resultado é' + n1);
    }
    else {
        console.log(resp2);
    }