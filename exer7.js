// O fatorial de um número o n(n!) é a multiplicação de todos os inteiros positivos de 1 até n. Escreva um algoritmo que utilizeo for para calcular o fatorial de um número qualquer e exiba o resultado.

let n = parseInt(prompt("Digite um número:"));
let fatorial = 1;

for (let i = 1; i <= num; i--) {
    fatorial = fatorial * i;
}

console.log(`O fatorial de ${num} é ${fatorial}`);