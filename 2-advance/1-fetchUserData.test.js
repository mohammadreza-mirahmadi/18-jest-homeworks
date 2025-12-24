const fetchUserData = require("./1-fetchUserData");

const mockUser = {
  id: 1,
  name: "user1",
  email: "user1@asdfads.com",
};

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve(mockUser),
  })
);

test("should return mocked user data", async () => {
  const result = await fetchUserData(1);

  expect(fetch).toHaveBeenCalledWith(
    "https://jsonplaceholder.typicode.com/users/1"
  );
  expect(result).toEqual(mockUser);
});
