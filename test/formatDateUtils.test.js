/**
 * Unit tests for formatDate() and getWeekday() in src/dates/formatDateUtils.js
 *
 * Ratech shows every worker the date (YYYY-MM-DD) and weekday of each shift.
 * The tests check zero padding, month and year changes, leap days and that
 * all seven weekdays are named correctly.
 */
import { expect } from "chai";
import { formatDate, getWeekday } from "../src/dates/formatDateUtils.js";

describe("dates/formatDateUtils.js", () => {
  describe("formatDate(date)", () => {
    it("formats a date as YYYY-MM-DD", () => {
      expect(formatDate(new Date(2026, 11, 25))).to.equal("2026-12-25");
    });

    it("adds a leading zero to one-digit months and days", () => {
      expect(formatDate(new Date(2026, 0, 5))).to.equal("2026-01-05");
    });

    it("formats the first and last day of a year", () => {
      expect(formatDate(new Date(2026, 0, 1))).to.equal("2026-01-01");
      expect(formatDate(new Date(2026, 11, 31))).to.equal("2026-12-31");
    });

    it("formats a leap day (29 Feb 2028)", () => {
      expect(formatDate(new Date(2028, 1, 29))).to.equal("2028-02-29");
    });

    it("ignores the time of day (a night shift at 23:59 keeps its date)", () => {
      expect(formatDate(new Date(2026, 11, 7, 23, 59))).to.equal("2026-12-07");
    });

    it("returns the two pay days of a month (10th and 25th)", () => {
      expect(formatDate(new Date(2026, 11, 10))).to.equal("2026-12-10");
      expect(formatDate(new Date(2026, 11, 25))).to.equal("2026-12-25");
    });

    it("does not change the date it is given", () => {
      const d = new Date(2026, 11, 7, 8, 30);
      formatDate(d);
      expect(d.getTime()).to.equal(new Date(2026, 11, 7, 8, 30).getTime());
    });
  });

  describe("getWeekday(date)", () => {
    it("returns the correct name for every day of one week (7-13 Dec 2026)", () => {
      const expected = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
      expected.forEach((name, i) => {
        expect(getWeekday(new Date(2026, 11, 7 + i))).to.equal(name);
      });
    });

    it("returns the weekday of a leap day (29 Feb 2028 is a Tuesday)", () => {
      expect(getWeekday(new Date(2028, 1, 29))).to.equal("Tuesday");
    });

    it("returns the weekday across a year change (1 Jan 2027 is a Friday)", () => {
      expect(getWeekday(new Date(2027, 0, 1))).to.equal("Friday");
    });

    it("does not depend on the time of day (Monday 00:00 and 23:59)", () => {
      expect(getWeekday(new Date(2026, 11, 7, 0, 0))).to.equal("Monday");
      expect(getWeekday(new Date(2026, 11, 7, 23, 59))).to.equal("Monday");
    });
  });
});
