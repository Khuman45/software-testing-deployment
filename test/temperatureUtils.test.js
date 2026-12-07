/**
 * Unit tests for celsiusToFahrenheit() in src/conversion/temperatureUtils.js
 *
 * Ratech uses temperatures to decide when outdoor snow work gets a
 * cold-work allowance. Conversion formula: F = C x 9/5 + 32.
 */
import { expect } from "chai";
import { celsiusToFahrenheit } from "../src/conversion/temperatureUtils.js";

describe("conversion/temperatureUtils.js", () => {
  describe("celsiusToFahrenheit(c)", () => {
    it("converts the freezing point: 0 C = 32 F", () => {
      expect(celsiusToFahrenheit(0)).to.equal(32);
    });

    it("converts the boiling point: 100 C = 212 F", () => {
      expect(celsiusToFahrenheit(100)).to.equal(212);
    });

    it("converts a cold winter day: -20 C = -4 F", () => {
      expect(celsiusToFahrenheit(-20)).to.equal(-4);
    });

    it("converts the point where both scales are equal: -40 C = -40 F", () => {
      expect(celsiusToFahrenheit(-40)).to.equal(-40);
    });

    it("converts body temperature: 37 C is about 98.6 F", () => {
      expect(celsiusToFahrenheit(37)).to.be.closeTo(98.6, 1e-10);
    });

    it("converts decimal values: -12.5 C = 9.5 F", () => {
      expect(celsiusToFahrenheit(-12.5)).to.be.closeTo(9.5, 1e-10);
    });

    it("converts absolute zero: -273.15 C is about -459.67 F", () => {
      expect(celsiusToFahrenheit(-273.15)).to.be.closeTo(-459.67, 1e-10);
    });

    it("gives a higher Fahrenheit value for a higher Celsius value", () => {
      expect(celsiusToFahrenheit(-5)).to.be.greaterThan(celsiusToFahrenheit(-10));
    });
  });
});
