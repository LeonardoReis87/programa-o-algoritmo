const input = require('readline-sync');
let n1 = input.questionInt('Digite um numero: ');

if (n1>10) {
    console.log(n1 + "Maior que 10");
} else {
    console.log(n1 + "Menor que 10");
} 