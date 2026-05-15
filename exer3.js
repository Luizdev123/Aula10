//Peça ao usuário um números e mostre a tabuada dele de 1 até 10.
//,ostrar no console no formato: 7 x 1 =7

let numero = parseInt(prompt('Digite um número para a tabuada!'));
for (let i = 1; i <= 10; i++){
    console.log(`${numero} x ${i} = ${numero*i}`);
}