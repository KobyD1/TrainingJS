// Calculator.js

class Calculator {

    constructor(initialValue = 0) {
        this.result = initialValue;
    }

    /**
     * Function 1: Adds a number to the current result.
     * @param {number} num - The number to add.
     */
    add(num) {
        this.result += num;
        return this.result; // Return the new result
    }

    /**
     * Function 2: Subtracts a number from the current result.
     * @param {number} num - The number to subtract.
     */
    subtract(num) {
        this.result -= num;
        return this.result; // Return the new result
    }
}

module.exports = Calculator;