/**
 * Smoke test: checks that the test runner works and the library can be imported.
 * Real tests for the 10 chosen functions will be added in separate files.
 */
import { expect } from "chai";
import { multiply } from "../src/math/basicMathUtils.js";

describe("Test setup", () => {
  it("imports a library function and runs it", () => {
    expect(multiply(2, 3)).to.equal(6);
  });
});
