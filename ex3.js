//chamando a biblioteca
const leia = require('readline-sync');

// declaracao de variaveis
let nome = leia.question("Digite o nome do doador: ");
let idade = leia.questionInt("Digite a idade do doador: ");
let primeiraDoacao = leia.keyInYNStrict("Primeira doação de sangue?: ");

//lacos condicionais

// Caso a idade esteja fora da faixa 18-69 anos
if (idade < 18 || idade > 69) {
    console.log(nome, "não está apto para doar sangue!");
}

// Caso a idade esteja na faixa especial 60-69 anos
else if (idade >= 60 && idade <= 69) {
    if (primeiraDoacao) {
        console.log(nome, "não está apto para doar sangue!");
    } else {              
        console.log(nome, "está apto para doar sangue!");
    }
}

// Caso a idade esteja entre 18 e 59 anos
else {
    console.log(nome, "está apto para doar sangue!");
}
