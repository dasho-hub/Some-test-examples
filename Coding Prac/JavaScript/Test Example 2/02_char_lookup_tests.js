import { expect } from "chai"
import { lookupChar } from "../functions/02_char_lookup.js"

describe("Char lookup function tests", function(){
    it("should return correct index when correct input data is given", function(){
        expect(lookupChar("string", 0)).to.equal("s")
        expect(lookupChar("   string 222   with spaces ", 5)).to.equal("r")
    })
    it("should return correct message when incorrect input data is given", function(){
        expect(lookupChar("string", -5)).to.equal("Incorrect index")
        expect(lookupChar("string", 25)).to.equal("Incorrect index")
    })
    it("should return undefined when incorrect input data type is given", function(){
        expect(lookupChar(1, 5)).to.be.undefined
        expect(lookupChar("stringgggg", "string2")).to.be.undefined
        expect(lookupChar("stringgggg", 12.45)).to.be.undefined
    })
})