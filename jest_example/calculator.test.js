// Calculator.test.js

const Calculator = require('./Calculator');

describe('Calculator Class', () => {
    let calc;

    beforeEach(() => {

        calc = new Calculator(0);
    });

    test('The add function should correctly accumulate the total', () => {
        calc.add(10);
        calc.add(5);

        expect(calc.result).toBe(15);
    });

    test('The subtract function should correctly decrease the total', () => {
        calc.add(20);
        // calc.subtract(8);

        expect(calc.result).toBe(12);
    });

    test('should initialize with a result of 0', () => {
        expect(calc.result).toBe(0);
    });
});