let soma = 0

for (let contador = 1; contador <= 5; contador++) {
    let nota = Number(prompt(`Insira a ${contador}º nota`))
    soma = soma + nota
}

let media = soma/5

alert (`A média das notas é ${media}`);
