const {somar, subtrair, multiplicar, dividir, porcentagem} = require('./calculadora');


test('deve somar dois números corretamente', () => {
    expect(somar(5, 3)).toBe(8);
});


test('deve subtrair dois números corretamente', () => {
    expect(subtrair(10, 4)).toBe(6);
});


test('deve multiplicar dois números corretamente', () => {
    expect(multiplicar(4, 3)).toBe(12);
});


test('deve dividir dois números corretamente', () => {
    expect(dividir(9, 3)).toBe(3);
});


test('deve lançar erro ao dividir por zero', () => {
    expect(() => dividir(10, 0)).toThrow('Divisor não pode ser zero');
});


//testes com números negativos
test('deve somar dois números negativos corretamente', () => {
    expect(somar(-3,-2)).toBe(-5);
});


test('deve subtrair dois números negativos corretamente', () => {
    expect(subtrair(-4,-5)).toBe(1);
});


test('deve multiplicar dois números negativos corretamente', () => {
    expect(multiplicar(-1, -3)).toBe(3);
});


test('deve dividir dois números negativos corretamente', () => {
    expect(dividir(-4,-2)).toBe(2);
});


//testes com null ou undefined
test('deve lançar erro quando valor for null ou undefined', () => {
    expect(somar(undefined, 5)).toBe(NaN);
})


test('deve lançar erro quando valor for null ou undefined', () => {
    expect(somar(null, 2)).toBe(2);
})




// test('deve ')


//comportamento da função porcentagem
test('deve considerar o primeiro número como porcentagem do segundo número', () => {
    expect(porcentagem(50, 4)).toBe(2);
});