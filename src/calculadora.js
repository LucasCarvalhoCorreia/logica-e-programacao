function somarDoisNumeros(valor1, valor2) {
    const resultado = valor1 + valor2;
    return resultado;
}

function calcularMediaDeDoisNumeros (valor1, valor2) {
    const resultadoSomaDeDoisValores = somarDoisNumeros(valor1, valor2);
    const resultadoDaMediaDeDoisValores = resultadoSomaDeDoisValores / 2;
    return resultadoDaMediaDeDoisValores;
}

module.exports = {
    somarDoisNumeros
}

/*const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('Tipos de cálculo disponíveis:');
console.log('1 - Soma');
console.log('2 - Subtração');
console.log('3 - Multiplicação');
console.log('4 - Divisão');

rl.question('Escolha o tipo de cálculo (1-4): ', (tipo) => {
    rl.question('Digite o primeiro número: ', (num1) => {
        rl.question('Digite o segundo número: ', (num2) => {
            const a = parseFloat(num1);
            const b = parseFloat(num2);
            let resultado;

            switch (tipo) {
                case '1':
                    resultado = a + b;
                    break;
                case '2':
                    resultado = a - b;
                    break;
                case '3':
                    resultado = a * b;
                    break;
                case '4':
                    resultado = b !== 0 ? a / b : 'Erro: divisão por zero';
                    break;
                default:
                    resultado = 'Tipo de cálculo inválido';
            }

            console.log('Resultado:', resultado);
            rl.close();
        });
    });
});*/