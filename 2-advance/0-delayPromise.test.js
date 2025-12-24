const getUserWithDelay = require("./0-delayPromise");

test("resolves after at least 1000ms", (done) => {
  const startTime = Date.now();

  getUserWithDelay(2).then((user) => {
    const elapsedTime = Date.now() - startTime;

    expect(elapsedTime).toBeGreaterThanOrEqual(1000);
    expect(user).toEqual({ id: 2, name: "User 2" });

    done();
  });
});
