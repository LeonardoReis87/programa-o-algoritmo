const input = require('readline-sync');
let n1 = input.questionInt('Digite um numer:;')
let n2 = input.questionInt('Digite um segundo numero:')

if (n1>n2) {
    console.log(n2 + 5);
} else {
    console.log(n1 + 5);
} 

if (n1>n2) {
    console.log(n1);
} else {
    console.log(n2);
} 