// Chamando a biblioteca para entrada de dados
const leia = require('readline-sync');

// Declaração de variáveis
let codigo = leia.questionInt("Digite o código do produto (1 a 6): ");
let quantidade = leia.questionInt("Digite a quantidade: ");

let produto;   // nome do produto
let preco;     // preço unitário

// Estrutura condicional SWITCH
switch (codigo) {
    case 1:
        produto = "Cachorro Quente";
        preco = 10.00;
        break;
    case 2:
        produto = "X-Salada";
        preco = 15.00;
        break;
    case 3:
        produto = "X-Bacon";
        preco = 18.00;
        break;
    case 4:
        produto = "Bauru";
        preco = 12.00;
        break;
    case 5:
        produto = "Refrigerante";
        preco = 8.00;
        break;
    case 6:
        produto = "Suco de Laranja";
        preco = 13.00;
        break;
    default:
        console.log("Código inválido! Digite um número entre 1 e 6.");
        process.exit(); // encerra o programa
}

// Cálculo do valor total
let total = quantidade * preco;

// Saída formatada
console.log(`\nProduto: `, produto);
console.log(`Valor total: R$`, total.toFixed(2));