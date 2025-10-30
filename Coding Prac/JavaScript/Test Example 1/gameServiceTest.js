import { expect } from "chai";
import { gameService } from "../functions/gameService.js";

describe("gameService Tests", function () {
    describe("getGames()", function () {
        it("Should return a successful response with a list of games", function () {
            let response = gameService.getGames()
            expect(response.status).to.equal(200)
            expect(response.data).to.be.an("array").that.has.lengthOf(3)
            expect(response.data[0]).to.include.keys("id", "title", "genre", "year", "developer", "description")
            expect(response.data[1]).to.include.keys("id", "title", "genre", "year", "developer", "description")
            expect(response.data[2]).to.include.keys("id", "title", "genre", "year", "developer", "description")
        })
    })
    describe("addGame()", function () {
        it("Should add a new game successfully", function () {
            let newGame = {
                id: "4",
                title: "NEW GAME",
                genre: "NEW GENRE",
                year: 2024,
                developer: "NEW DEV",
                description: "NEW DESCRIPTION"
            }
            const response = gameService.addGame(newGame)
            expect(response.message).to.equal("Game added successfully.")
            expect(response.status).to.equal(201)
            const allGames = gameService.getGames().data
            expect(allGames).to.include(newGame)
        })
        it("Should return an error for invalid game data", function () {
            let newGame = {
                id: "4",
                title: "NEW GAME",
                genre: "NEW GENRE",
            }
            const response = gameService.addGame(newGame)
            expect(response.error).to.equal("Invalid Game Data!")
            expect(response.status).to.equal(400)
        })

    })
    describe("deleteGame()", function () {
        it("Should delete an existing game by ID", function () {
            const gameToDelete = "2"
            let response = gameService.deleteGame(gameToDelete)
            expect(response.message).to.equal("Game deleted successfully.")
            expect(response.status).to.equal(200)
            const allGames = gameService.getGames().data
            const foundGames = allGames.filter(game => game.id === gameToDelete)
            expect(foundGames.length).to.equal(0)
        })
        it("Should return an error if the game is not found", function () {
            const gameToDelete = "547"
            const response = gameService.deleteGame(gameToDelete)
            expect(response.error).to.equal("Game Not Found!")
            expect(response.status).to.equal(404)
        })
    })
    describe("updateGame()", function () {
        it("Should update an existing game with new data", function () {
            const oldId = "1"
            const newGame = {
                id: oldId,
                title: "The Legend of Zelda: Breath of the Wild",
                genre: "Action-adventure",
                year: 2017,
                developer: "Nintendo",
                description: "UPDATED An action-adventure game in an open world."
            }
            const response = gameService.updateGame(oldId, newGame)
            expect(response.message).to.equal("Game updated successfully.")
            expect(response.status).to.equal(200)
            const allGames = gameService.getGames().data
            expect(allGames).to.deep.include(newGame)

        })
        it("Should return an error if the game to update is not found", function () {
            const oldId = "4546"
            const newGame = {
                id: oldId,
                title: "The Legend of Zelda: Breath of the Wild",
                genre: "Action-adventure",
                year: 2017,
                developer: "Nintendo",
                description: "An action-adventure game in an open world."
            }
            const response = gameService.updateGame(oldId, newGame)
            expect(response.error).to.equal("Game Not Found!")
            expect(response.status).to.equal(404)
        })
        it("Should return an error if the new game data is invalid", function () {
            const oldId = "1"
            const newGame = {
                id: oldId,
                title: "The Legend of Zelda: Breath of the Wild",
                genre: "Action-adventure"
            }
            const response = gameService.updateGame(oldId, newGame)
            expect(response.error).to.equal("Invalid Game Data!")
            expect(response.status).to.equal(400)
        })
    })
})