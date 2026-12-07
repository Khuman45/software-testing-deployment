/**
 * Unit tests for isNegative() in src/math/numberUtils.js
 *
 * Ratech uses isNegative to reject impossible values such as -3 working hours
 * or a negative pay amount before they are saved.
 */
import { expect } from "chai";
import { isNegative } from "../src/math/numberUtils.js";

describe("math/numberUtils.js", () => {
  describe("isNegative(n)", () => {
    it("returns true for a negative integer (-3 hours)", () => {
      expect(isNegative(-3)).to.equal(true);
    });

    it("returns true for a negative decimal (-0.5 hours)", () => {
      expect(isNegative(-0.5)).to.equal(true);
    });

    it("returns false for a positive number (7.5 hours)", () => {
      expect(isNegative(7.5)).to.equal(false);
    });

    it("returns false for zero (a day with no hours is not negative)", () => {
      expect(isNegative(0)).to.equal(false);
    });

    it("returns false for negative zero (-0)", () => {
      expect(isNegative(-0)).to.equal(false);
    });

    it("returns true for a very small negative number", () => {
      expect(isNegative(-Number.MIN_VALUE)).to.equal(true);
    });

    it("returns true for -Infinity and false for Infinity", () => {
      expect(isNegative(-Infinity)).to.equal(true);
      expect(isNegative(Infinity)).to.equal(false);
    });

    it("returns false for NaN (not a number is not negative)", () => {
      expect(isNegative(NaN)).to.equal(false);
    });
  });
});
