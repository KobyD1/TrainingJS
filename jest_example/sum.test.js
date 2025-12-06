

const sum = require('./math');



describe('testing for sum function', () => {

    test('testing for sum function with typical numbers ', () => {

        expect(sum(2,3)).toBe(5)
    })
    test('testing for sum function with negative numbers ', () => {})

    expect(sum(-2,-3),).toBe(-5)

test('testing for sum function with zero ', () => {

    expect(sum(-2,0)).toBe(-2)
})

})