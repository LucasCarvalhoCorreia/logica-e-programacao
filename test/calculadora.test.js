const { somarDoisNumeros } = require('../src/calculadora');
const { expect } = require('chai');

describe('Testes da Função de Soma', function () {

    it('A função deve ser capaz de somar dois números positivos', function () {
        //Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(15, 130);
        
        //Compara o resultado com o valor que você espera
        expect(resultadoDaSoma).to.equal(145);
    });

    it('A função deve ser capaz de somar um número positivo e um negativo', function () {
        const resultadoDaSoma = somarDoisNumeros(15, -90);
        expect(resultadoDaSoma).to.equal(-75);
    });

    it('A função deve ser capaz de somar dois números negativos', function () {
        const resultadoDaSoma = somarDoisNumeros(-30, -90);
        expect(resultadoDaSoma).to.equal(-120);
    });

    it('A função deve ser capaz de somar dois números positivos decimais', function () {
        const resultadoDaSoma = somarDoisNumeros(15.50, 130.14);
         expect(resultadoDaSoma).to.equal(145.64);
    });

    it('A função deve ser capaz de somar um número positivo e um negativo decimais', function () {
        const resultadoDaSoma = somarDoisNumeros(15.40, -90.60);
        expect(resultadoDaSoma).to.equal(-75.19999999999999);
    });

    it('A função deve ser capaz de somar dois números negativos decimais', function () {
        const resultadoDaSoma = somarDoisNumeros(-30.20, -90.70);
        expect(resultadoDaSoma).to.equal(-120.90);
    });

    it('A função deve ser capaz de somar dois um número com zero', function () {
        const resultadoDaSoma = somarDoisNumeros(80, 0);
        expect(resultadoDaSoma).to.equal(80);
    });

    it('A função deve ser capaz de somar dois números zeros', function () {
        const resultadoDaSoma = somarDoisNumeros(0, 0);
        expect(resultadoDaSoma).to.equal(0);
    });
});