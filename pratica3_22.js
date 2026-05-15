let num;
let somaPares = 0;
let multiImpar = 1;

for(i=1; i<=10; i++){
    num = parseInt(prompt("Digite um número:"));
    if(num%2 == 0){
        somaPares +=num;
    }
    else{
        multiImpar *= num;
    }
}
console.log(`O produto dos ímparas é: ${multiImpar}\n E a soma dos pares é: ${somaPares}`);