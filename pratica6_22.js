let idade = 0;
let somaIdades = 0;
let qtd = 0;

while(idade !== 0){
    idade = parseInt(prompt(`Digite uma idade:`));
    if (idade !== 0){
        soma += idade;
        qtd++;
    }
}
if (qtd > 0){
    let mediaIdades = somaIdades/qtd;
    alert(`A média das idades é ${mediaIdades.toFixed(2)}`)
} else{
    alert("Idade inválida");
}