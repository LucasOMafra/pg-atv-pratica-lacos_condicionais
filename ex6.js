const leia = require('readline-sync')

let nome = leia.question("Nome do colaborador: ")
let cargo = leia.questionInt("Cargo: ")
let salario = leia.questionInt("Salário: ")

switch (cargo) {
    case 1:
        cargo = "Gerente";
        reajuste = 0.10;
        break;
    case 2:
        produto = "Vendedor";
        reajuste = 0.07;
        break;
    case 3:
        produto = "Supervisor";
        reajuste = 0.09;
        break;
    case 4:
        produto = "Motorista";
        reajuste = 0.06;
        break;
    case 5:
        produto = "Estoquista";
        reajuste = 0.05;
        break;
    case 6:
        produto = "Tecnico de TI";
        reajuste = 0.08;
        break;
    default:
        console.log("Código inválido! Digite um número entre 1 e 6.");
        process.exit(); // encerra o programa
}

// Cálculo do valor total
let total = salario + (reajuste * salario);

// Saída formatada
console.log(`\nNome do colaborador: `, nome);
console.log(`Cargo: `, cargo);
console.log(`Novo salário: R$`, total.toFixed(2));