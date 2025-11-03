//chamando a biblioteca
const leia = require ('readline-sync')

//declaracao de variavies
let numa = leia.questionInt ("Digite o número A: ")
let numb = leia.questionInt ("Digite o número B: ")
let numc = leia.questionInt ("Digite o número C: ")

//operadores
let soma = (numa + numb)

//lacos condicionais
if (soma > numc ) {
    console.log("A soma de A + B é maior do que C")
}
else if (soma < numc ) {
    console.log("A soma de A + B é menor do que C")
}
else {
    console.log("A soma de A + B é igual a C")
}