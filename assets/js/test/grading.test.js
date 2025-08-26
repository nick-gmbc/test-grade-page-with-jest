/**
 * @jest-environment jsdom
 */
const {findGrade} = require("../grading.js");
const {findGradeButton} = require("../grading.js");

beforeEach (() => {
    let fs = require("fs");
    let fileContents = fs.readFileSync("index.html","utf-8");
    document.open();
    document.write(fileContents);
    document.close();
})

describe("Grading Test", () => {
    test("Should pass on a mark of 100", () => {
        expect(findGrade(100)).toBe("Pass");
    });
    test("Should fail on a mark of 0", () => {
        expect(findGrade(0)).toBe("Fail");
    });
    test("Should fail on a mark of 40", () => {
        expect(findGrade(0)).toBe("Fail");
    });
    test("Should pass on a mark of 41", () => {
        expect(findGrade(41)).toBe("Pass");
    });
    test("Throw error on negative number", () => {
        expect(() => findGrade(-1)).toThrow("Mark argument must be 0 or more");
    });
    test("Throw error for mark over 100", () => {
        expect(() => findGrade(101)).toThrow("Mark argument must be 100 or less");
    });
    test("Throw error for no mark given as argument", () => {
        expect(() => findGrade()).toThrow("findGrade requires one argument");
    });
});

describe("Grading System DOM (UI) Test", () => { 
    test("Expects Pass to be displayed as result when 100 entered as the mark", () => {
        const input = document.getElementById("mark");
        input.value = "100";
        findGradeButton();
        expect (document.getElementById("result").innerHTML).toEqual("Pass");
    })
    test("Expects Fail to be displayed as result when 0 entered as the mark", () => {
        const input = document.getElementById("mark");
        input.value = "0";
        findGradeButton();
        expect (document.getElementById("result").innerHTML).toEqual("Fail");
    })
    test("Expects error to be displayed as result when -1 entered as the mark", () => {
        const input = document.getElementById("mark");
        input.value = "-1";
        findGradeButton();
        expect (document.getElementById("result").innerHTML).toEqual("Mark argument must be 0 or more");
    })
})