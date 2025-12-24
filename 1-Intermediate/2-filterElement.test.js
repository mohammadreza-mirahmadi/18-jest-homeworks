const filterElement = require("./2-filterElement");

describe("fillterElement", () => {
  test("The output should be an empty array for an empty array.", () => {
    expect(filterElement([], "grape")).toEqual([]);
  });

  test('The output should be ["apple"] for ["chien", "apple", "chat", "vache"].', () => {
    expect(filterElement(["chien", "apple", "chat", "vache"], "apple")).toEqual(
      ["apple"]
    );
  });
});
