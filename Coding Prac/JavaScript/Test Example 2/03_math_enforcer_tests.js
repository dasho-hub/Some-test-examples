import { expect } from "chai";
import { mathEnforcer } from "../functions/03_math_enforcer.js";

describe("mathEnforcer object functions testing", function(){
    describe("addFive function testing", function(){
        it("should return correct value when input is a number", function(){
            expect(mathEnforcer.addFive(5)).to.equal(10)
            expect(mathEnforcer.addFive(0)).to.equal(5)
            expect(mathEnforcer.addFive(2.14)).to.closeTo(7.14, 0.01)
            expect(mathEnforcer.addFive(-2)).to.equal(3)
        })
        it("should return undefined value when input is a non-number", function(){
            expect(mathEnforcer.addFive("2")).to.be.undefined
            expect(mathEnforcer.addFive([])).to.be.undefined
            expect(mathEnforcer.addFive({})).to.be.undefined
            expect(mathEnforcer.addFive(null)).to.be.undefined
            expect(mathEnforcer.addFive(undefined)).to.be.undefined
        })
    })
    describe("subtractTen function testing", function(){
        it("should return correct value when input is a number", function(){
            expect(mathEnforcer.subtractTen(5)).to.equal(-5)
            expect(mathEnforcer.subtractTen(0)).to.equal(-10)
            expect(mathEnforcer.subtractTen(12.14)).to.closeTo(2.14, 0.01)
            expect(mathEnforcer.subtractTen(15)).to.equal(5)
            expect(mathEnforcer.subtractTen(-15)).to.equal(-25)
        })
        it("should return undefined value when input is a non-number", function(){
            expect(mathEnforcer.subtractTen("2")).to.be.undefined
            expect(mathEnforcer.subtractTen([])).to.be.undefined
            expect(mathEnforcer.subtractTen({})).to.be.undefined
            expect(mathEnforcer.subtractTen(null)).to.be.undefined
            expect(mathEnforcer.subtractTen(undefined)).to.be.undefined
        })
    })
    describe("sum function testing", function(){
        it("should return correct value only when given two numbers", function(){
            expect(mathEnforcer.sum(5, 14)).to.equal(19)
            expect(mathEnforcer.sum(0, 4)).to.equal(4)
            expect(mathEnforcer.sum(12.14, 6)).to.closeTo(18.14, 0.01)
            expect(mathEnforcer.sum(15, -4.5)).to.closeTo(10.5, 0.01)
            expect(mathEnforcer.sum(-15, -4)).to.equal(-19)
        })
        it("should return undefined value when either or both input is a non-number", function(){
            expect(mathEnforcer.sum("2", 4)).to.be.undefined
            expect(mathEnforcer.sum(6, "6")).to.be.undefined
            expect(mathEnforcer.sum(2, [])).to.be.undefined
            expect(mathEnforcer.sum([], -45)).to.be.undefined
            expect(mathEnforcer.sum({}, 2)).to.be.undefined
            expect(mathEnforcer.sum(12, {})).to.be.undefined
            expect(mathEnforcer.sum(12, undefined)).to.be.undefined
            expect(mathEnforcer.sum(undefined, 2)).to.be.undefined
            expect(mathEnforcer.sum(null, 21)).to.be.undefined
            expect(mathEnforcer.sum(21, null)).to.be.undefined
            expect(mathEnforcer.sum(null, null)).to.be.undefined
            expect(mathEnforcer.sum("null", "")).to.be.undefined
            expect(mathEnforcer.sum("null", {})).to.be.undefined
            expect(mathEnforcer.sum("4", [])).to.be.undefined
            expect(mathEnforcer.sum(21, null)).to.be.undefined
        })
    })
})