import { expect } from "chai";
import { foodDelivery } from "../functions/06_food_delivery.js";

describe("foodDelivery object tests", function () {
    describe("getCategory function tests", function () {
        it("should throw an error when invalid input is given", function () {
            expect(() => foodDelivery.getCategory("Something")).to.throw("Invalid Category!")
            expect(() => foodDelivery.getCategory("123")).to.throw("Invalid Category!")
            expect(() => foodDelivery.getCategory(123)).to.throw("Invalid Category!")
            expect(() => foodDelivery.getCategory(null)).to.throw("Invalid Category!")
            expect(() => foodDelivery.getCategory([])).to.throw("Invalid Category!")
            expect(() => foodDelivery.getCategory({})).to.throw("Invalid Category!")
            expect(() => foodDelivery.getCategory(true)).to.throw("Invalid Category!")
        })
        it("should return correct message when valid category is given", function () {
            expect(foodDelivery.getCategory("All")).to.equal("All available dishes.")
            expect(foodDelivery.getCategory("Vegan")).to.equal("Dishes that contain no animal products.")
            expect(foodDelivery.getCategory("Vegetarian")).to.equal("Dishes that contain no meat or fish.")
            expect(foodDelivery.getCategory("Gluten-Free")).to.equal("Dishes that contain no gluten.")
        })
    })
    describe("addMenuItem function tests", function () {
        const menuItems = [
            { name: "salad", price: 8 },
            { name: "soup", price: 5 },
            { name: "steak", price: 20 },
        ]
        const invalidMenuItems = []

        it("should throw an error when invalid input is given", function () {
            expect(() => foodDelivery.addMenuItem("string instead of array", 15)).to.throw("Invalid Information!")
            expect(() => foodDelivery.addMenuItem("string instead of array", "string instead of number")).to.throw("Invalid Information!")
            expect(() => foodDelivery.addMenuItem(menuItems, "string instead of number")).to.throw("Invalid Information!")
            expect(() => foodDelivery.addMenuItem("string instead of array", 15)).to.throw("Invalid Information!")
        })
        it("should throw an error when maxPrice input is less than 5 and menu items lower than 1", function () {
            expect(() => foodDelivery.addMenuItem(menuItems, 4.8)).to.throw("Invalid Information!")
            expect(() => foodDelivery.addMenuItem(invalidMenuItems, 6)).to.throw("Invalid Information!")
        })
        it("should add items with valid price and return correct array length", function () {
            expect(foodDelivery.addMenuItem(menuItems, 10)).to.equal("There are 2 available menu items matching your criteria!")
        })
    })
    describe("calculateOrderCost function tests", function () {
        it("should calculate correct price without discount", function () {
            const shipping = ["standard"]
            const addOns = ["sauce", "beverage"]
            expect(foodDelivery.calculateOrderCost(shipping, addOns, false)).to.equal("You spend $7.50 for shipping and addons!")
        })
        it("should calculate correct price with discount", function () {
            const shipping = ["express"]
            const addOns = ["sauce", "beverage"]
            expect(foodDelivery.calculateOrderCost(shipping, addOns, true)).to.equal("You spend $8.07 for shipping and addons with a 15% discount!")
        })
        it("should throw error for invalid parameters", function () {
            expect(() => foodDelivery.calculateOrderCost("string", [], true)).to.throw("Invalid Information!")
            expect(() => foodDelivery.calculateOrderCost([], "string", false)).to.throw("Invalid Information!")
            expect(() => foodDelivery.calculateOrderCost([], [], "string")).to.throw("Invalid Information!")
        })
    })
})