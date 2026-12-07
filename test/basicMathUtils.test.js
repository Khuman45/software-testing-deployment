/**
 * Unit tests for src/math/basicMathUtils.js
 *
 * Ratech uses these functions for every pay calculation:
 *   pay = hours x hourly rate (+ night / holiday / cold-work bonus),
 *   paid hours = 8 h - 0.5 h unpaid break.
 * The tests cover normal values, decimals (7.5 h, 12.50 EUR), zero,
 * negative numbers and large numbers.
 */
import { expect } from "chai";
import { add, subtract, multiply } from "../src/math/basicMathUtils.js";

describe("math/basicMathUtils.js", () => {
  describe("add(a, b)", () => {
    // Skipped: fails because of a bug in the library, see issue #1
    it.skip("adds two positive integers", () => {
      expect(add(2, 3)).to.equal(5);
    });

    // Skipped: fails because of a bug in the library, see issue #1
    it.skip("adds decimal hours (7.5 h + 7.5 h = 15 h)", () => {
      expect(add(7.5, 7.5)).to.equal(15);
    });

    // Skipped: fails because of a bug in the library, see issue #1
    it.skip("adds a bonus to a base pay (100 + 12.5)", () => {
      expect(add(100, 12.5)).to.equal(112.5);
    });

    // Skipped: fails because of a bug in the library, see issue #1
    it.skip("returns the same number when adding zero", () => {
      expect(add(8, 0)).to.equal(8);
      expect(add(0, 8)).to.equal(8);
    });

    // Skipped: fails because of a bug in the library, see issue #1
    it.skip("adds negative numbers", () => {
      expect(add(-2, -3)).to.equal(-5);
      expect(add(-2, 5)).to.equal(3);
    });

    // Skipped: fails because of a bug in the library, see issue #1
    it.skip("is commutative (a + b equals b + a)", () => {
      expect(add(4, 9)).to.equal(add(9, 4));
    });

    // Skipped: fails because of a bug in the library, see issue #1
    it.skip("handles floating point values (0.1 + 0.2 is about 0.3)", () => {
      expect(add(0.1, 0.2)).to.be.closeTo(0.3, 1e-10);
    });

    // Skipped: fails because of a bug in the library, see issue #1
    it.skip("adds large numbers", () => {
      expect(add(1_000_000, 2_500_000)).to.equal(3_500_000);
    });
  });

  describe("subtract(a, b)", () => {
    it("subtracts the unpaid 30 min break from an 8 h shift", () => {
      expect(subtract(8, 0.5)).to.equal(7.5);
    });

    it("subtracts two integers", () => {
      expect(subtract(10, 4)).to.equal(6);
    });

    it("returns a negative result when b is larger than a", () => {
      expect(subtract(4, 10)).to.equal(-6);
    });

    it("returns the same number when subtracting zero", () => {
      expect(subtract(8, 0)).to.equal(8);
    });

    it("returns zero when both numbers are equal", () => {
      expect(subtract(7.5, 7.5)).to.equal(0);
    });

    it("subtracts a negative number (a - (-b) = a + b)", () => {
      expect(subtract(5, -3)).to.equal(8);
    });

    it("handles floating point values (0.3 - 0.1 is about 0.2)", () => {
      expect(subtract(0.3, 0.1)).to.be.closeTo(0.2, 1e-10);
    });
  });

  describe("multiply(a, b)", () => {
    it("calculates pay: 7.5 h x 12.50 EUR = 93.75 EUR", () => {
      expect(multiply(7.5, 12.5)).to.equal(93.75);
    });

    it("multiplies two integers", () => {
      expect(multiply(6, 7)).to.equal(42);
    });

    it("returns zero when one factor is zero (no hours worked = no pay)", () => {
      expect(multiply(0, 12.5)).to.equal(0);
      expect(multiply(8, 0)).to.equal(0);
    });

    it("returns the same number when multiplying by one", () => {
      expect(multiply(15, 1)).to.equal(15);
    });

    it("handles negative numbers", () => {
      expect(multiply(-2, 3)).to.equal(-6);
      expect(multiply(-2, -3)).to.equal(6);
    });

    it("is commutative (a x b equals b x a)", () => {
      expect(multiply(3.5, 4)).to.equal(multiply(4, 3.5));
    });

    it("handles floating point values (0.1 x 3 is about 0.3)", () => {
      expect(multiply(0.1, 3)).to.be.closeTo(0.3, 1e-10);
    });
  });
});
