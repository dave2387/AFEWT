const clinetLogic = require("./myTest");
const leapYear = require("./myTest");

// describe("Initial Test", () => {
//   test("2024 is leap year", () => {
//     expect(leapYear(2024)).toBe(true);
//   });
//   test("2025 is not a leap year", () => {
//     expect(leapYear(2025)).toBe(false);
//   });
//   test("2027 is not a leap year", () => {
//     expect(leapYear(2027)).toBe(false);
//   });
//   test("2028 is leap year", () => {
//     expect(leapYear(2028)).toBe(true);
//   });
// });

describe("Client Logic Test",()=>{
    test("numbers are",()=>{
        expect(clinetLogic(4,4)).toBe(8);
        expect(clinetLogic(3,4)).toBe(-1);
        expect(clinetLogic(3,-4)).toBe(-1);
        expect(clinetLogic(4,-4)).toBe(8);
    });
})