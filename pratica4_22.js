let menor = 1000;

for(let i=1; i<=8; i++){
    let idade = parseFloat(prompt(`Digite a idade de ${i}* pessoa:`));
    if(idade < menor){
        menor = idade;
    }
}
alert(`A menor idade é: ${menor}`);