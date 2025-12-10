

const {sum,multiple} = require('./math');





describe('testing for sum function', () => {

    test('testing for sum function with typical numbers ', () => {

        expect(sum(2,3)).toBe(5)
    })
    test('testing for sum function with negative numbers ', () => {})

    expect(sum(-2,-3),).toBe(-5)

test('testing for sum function with zero ', () => {

    expect(sum(-2,0)).toBe(-2)
})

    test('skipping example testing for sum function with negative numbers ', () => {
        expect(sum(-2,0)).toBe(2)

    })

    test('snapshot example ', () => {
        expect(sum(2,5)).toMatchSnapshot()

    })



})