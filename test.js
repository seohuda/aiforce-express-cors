const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("./index.js");

test("allows the localhost:5173 origin via CORS headers", async () => {
  const server = app.listen(0);
  const { port } = server.address();
  try {
    const res = await fetch(`http://localhost:${port}/api/data`, {
      headers: { Origin: "http://localhost:5173" },
    });
    assert.equal(
      res.headers.get("access-control-allow-origin"),
      "http://localhost:5173",
    );
  } finally {
    server.close();
  }
});
