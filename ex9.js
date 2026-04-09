const input = require('readline-sync');
let n1 = input.questionInt('Digite um numero:');
let n2 = input.questionInt('Digite um segundo numero:');
let n3 = input.questionInt('Digite um terceiro numero:');
let n4 = input.questionInt('Digite um quarto numero');
let r1 = n1 + n2;
let r2 = n3 - n4;
let resp = r1 + r2;

if (resp > 10) {
    console.log('resultado é maior que dez');
} else {
    console.log('seu resultado é menor que 10');
}