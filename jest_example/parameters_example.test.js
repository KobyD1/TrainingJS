describe('function tests with multiple parameters', () => {
    test.each([
        [1, 2, 3,'Pass'],   // input1, input2, expected
        [2, 0, 2,'Pass'],
        [3, -5, -2,'Pass'],
        [3, 5, 2,'Fail'],
    ])('adding numbers ', (a, b, expected, isPass) => {
        console.log(isPass,"-trying to add ", a ,"and ",b,"the results is ",expected);
        expect(a + b).toBe(expected);
    });
});
