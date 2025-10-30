import { expect } from "chai"
import { isOddOrEven } from "../functions/01_even_or_odd.js"

describe("is odd or even func tests", function () {
    it("should return undefined when input isnt string", function () {
        expect(isOddOrEven(123)).to.be.undefined
        expect(isOddOrEven({})).to.be.undefined
        expect(isOddOrEven(null)).to.be.undefined
        expect(isOddOrEven([])).to.be.undefined
    })
    it("should return even if the string length is even", function () {
        expect(isOddOrEven("four")).to.equal("even")
        expect(isOddOrEven("five")).to.equal("even")
        expect(isOddOrEven("severe")).to.equal("even")
    })
    it("should return odd if the string length is odd", function () {
        expect(isOddOrEven("one")).to.equal("odd")
    })
    it("should return correct value when pass different input", function () {
        expect(isOddOrEven("")).to.equal("even")
        expect(isOddOrEven("o")).to.equal("odd")
        expect(isOddOrEven(null)).to.be.undefined
    })
})