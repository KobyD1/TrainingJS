// math.test.js
const math = require('./math');
describe('testing for snapshot', () => {

test("math module snapshot", () => {
    expect(math).toMatchSnapshot();
});

test("sum snapshot", () => {
    expect(math.sum(2, 3)).toMatchSnapshot();
});

test("multiple snapshot", () => {
    expect(math.multiple(8, 2)).toMatchSnapshot();
});
});

