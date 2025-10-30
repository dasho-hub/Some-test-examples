import { expect } from "chai";
import { workforceManagement } from "../functions/07_workforce_management.js";

describe("testing workforceManagement object functions", function () {
    describe("recruitStaff function tests", function () {
        it("should throw an error when trying to recruit non-developer role", function () {
            expect(() => workforceManagement.recruitStaff("John", "QA", 2)).to.throw("We are not currently hiring for this role.")
        })
        it("should return correct message when hiring with >= 4 experience", function () {
            expect(workforceManagement.recruitStaff("George", "Developer", 4)).to.equal(`George has been successfully recruited for the role of
    Developer.`)
        })
        it("should return correct message when conditions for hire are not met", function () {
            expect(workforceManagement.recruitStaff("John", "Developer", 3)).to.equal(`John is not suitable for this role.`)
        })
        describe("computeWages function tests", function () {
            it("should throw an error when given negative number or non-number input", function () {
                expect(() => workforceManagement.computeWages(-5)).to.throw("Invalid hours")
                expect(() => workforceManagement.computeWages("string")).to.throw("Invalid hours")
            })
            it("should return correct value when given valid input", function () {
                expect(workforceManagement.computeWages(160)).to.equal(2880)
            })
            it("should return correct value when sufficient hours for bonus given", function () {
                expect(workforceManagement.computeWages(165)).to.equal(4470)
            })
        })
        describe("dismissEmployee function tests", function () {
            const validWorkforce = ["John", "Paul", "Keith", "Steve"]
            it("should throw an error when non-array or wrong index given", function () {
                expect(() => workforceManagement.dismissEmployee(validWorkforce, 6)).to.throw("Invalid input")
                expect(() => workforceManagement.dismissEmployee(validWorkforce, 2.5)).to.throw("Invalid input")
                expect(() => workforceManagement.dismissEmployee(validWorkforce, -2)).to.throw("Invalid input")
                expect(() => workforceManagement.dismissEmployee("string", 2)).to.throw("Invalid input")
                expect(() => workforceManagement.dismissEmployee([], "2")).to.throw("Invalid input")
            })
            it("should remove employee from array when given correct input", function () {
                expect(workforceManagement.dismissEmployee(validWorkforce, 1)).to.equal("John, Keith, Steve")
            })
        })
    })
})