const isTruthyOrFalsy = require("./0-isTruthyOrFalsy");

describe("isTrutyOrFalsy test", () => {
  test("test truthy value", () => {
    expect(isTruthyOrFalsy("hello")).toBeTruthy();
    expect(isTruthyOrFalsy(10)).toBeTruthy();
    expect(isTruthyOrFalsy(true)).toBeTruthy();
  });

  test("test falsy value", () => {
    expect(isTruthyOrFalsy("")).toBeFalsy();
    expect(isTruthyOrFalsy(0)).toBeFalsy();
    expect(isTruthyOrFalsy(false)).toBeFalsy();
    expect(isTruthyOrFalsy(null)).toBeFalsy();
    expect(isTruthyOrFalsy(undefined)).toBeFalsy();
  });
});
