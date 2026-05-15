// Utilize um laço para ler esses 5 númerose, ao final, insprimir qual foi o maior valor digitado.
// Dica: Use uma variável maior iniciada com um valor muito naixo.

let maior = 0;
let num;
for (let i = 1; i <= 5; i++) {
    num = parseInt(prompt(`Digite um número:`));

    if (num > maior) {
        maior = num;
    }
}

console.log("O maior valor digitado foi:", maior);
