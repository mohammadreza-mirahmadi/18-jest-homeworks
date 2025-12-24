const checkAge = require("./0-checkAge");

describe("checkAge", () => {
  test("20 should be greater than 18", () => {
    expect(checkAge(20)).toBe("You are eligible");
  });

  test("The output for 16 should be undefined.", () => {
    expect(checkAge(16)).toBeUndefined();
  });
});
