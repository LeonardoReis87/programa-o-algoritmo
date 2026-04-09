const input = require('readline-sync');
let n1 = input.questionInt('Digite um numero:');
let n2 = input.questionInt('Digite um segundo numero:');
let resp = (n1 + n2);

if (n1 < n2 ) {
    console.log(n1 * 10, n2 / 2);
} else {
    console.log(n2 * 10, n1 / 2);
}
 if (resp % 2 ==0) {
    console.log('resultado é par')
} else {
    console.log('resultado é impar');
}