const getAverage = require("./1-getAverage");

describe("getAverage", () => {
  test("Average should be greater than 5 for values 6, 7, and 6.", () => {
    expect(getAverage(6, 7, 6)).toBeGreaterThan(5);
  });
  test("Average should be less than 5 for values 2, 3, and 4.", () => {
    expect(getAverage(2, 3, 4)).toBeLessThan(5);
  });
  test("Average should be equal to 5 for values 4, 5, and 6.", () => {
    expect(getAverage(4, 5, 6)).toBe(5);
  });
});
