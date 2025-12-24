const sum = require("./2-sum2");

describe("", () => {
  test("test of the sum of 1 and 2", () => {
    expect(sum(1, 2)).toBe(3);
  });
  test("test of the sum of -1 and -2", () => {
    expect(sum(-1, -2)).toBe(-3);
  });
  test("test for invalid input", () => {
    expect(() => sum("asdf", -2)).toThrow();
  });
});
