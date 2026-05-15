// Faça que programa que receba a idade e o peso de sete pessoas. Calcule e mostre;
// - a quantidade de pessoas com mais de 90 quilos;
// - a média das idades das sete pessoas.


//faça um programa que receba a idade e o peso de sete pessoas. Calcule e mostre;
//a quantidade com mais de 90 kilos
//a media das idades das setes pessoas

let peso, idade;
let cont90 = 0, somaIdade = 0;

for (let i = 1; i <= 7; i++) {
    peso = parseFloat(prompt("Digite o peso da pessoa " + i + ":"));
    idade = parseInt(prompt("Digite a idade da pessoa " + i + ":"));

    if (peso > 90) {
        cont90++;
    }

    somaIdade += idade;
}

let mediaIdade = somaIdade / 7;

console.log("Quantidade de pessoas com mais de 90 kg: " + cont90);
console.log("Média das idades: " + mediaIdade.toFixed(2));