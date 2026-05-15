let num;
let somaNum = 0;
let mediaNum = 0;

for(i=1; i<=5; i++){
    num = parseInt(prompt("Digite um número:"))
    somaNum += num;
    mediaNum = somaNum/5;
}
console.log(`A soma dos números é: ${somaNum} e a média é: ${mediaNum}`);