import { expect } from "chai";
import { movieService } from "../functions/movieService.js"


describe("movieService Tests", function () {

    describe("getMovies()", function () {
        it("Should return all movies with status 200", function () {
            const response = movieService.getMovies()
            expect(response.status).to.equal(200)
            expect(response.data).to.be.an('array').that.has.lengthOf(3)
            expect(response.data[0]).to.include.keys('id', 'name', 'genre', 'year', 'director', 'rating', 'duration', 'language', 'desc')
            expect(response.data[1]).to.include.keys('id', 'name', 'genre', 'year', 'director', 'rating', 'duration', 'language', 'desc')
            expect(response.data[2]).to.include.keys('id', 'name', 'genre', 'year', 'director', 'rating', 'duration', 'language', 'desc')
        })
    });

    describe("addMovie()", function () {
        it("Should successfully add a new movie, which is present in the new movie list", function () {
            const newMovie = {
                id: "52",
                name: "12 Angry Men",
                genre: "Drama",
                year: 1957,
                director: "Sidney Lumet",
                rating: 9.0,
                duration: 96,
                language: "English",
                desc: "The jury in a New York City murder trial is frustrated by a single member whose skeptical caution forces them to more carefully consider the evidence before jumping to a hasty verdict."
            }
            const response = movieService.addMovie(newMovie)
            expect(response.status).to.equal(201)
            expect(response.message).to.equal("Movie added successfully.")
            expect(movieService.movies).to.include(newMovie)
        })
        it("Should NOT add a new movie, when wrong input is given", function () {
            const newMovie = {
                id: "52",
                name: "12 Angry Men",
                genre: "Drama",
                year: 1957,
                director: "Sidney Lumet",
            }
            const response = movieService.addMovie(newMovie)
            expect(response.status).to.equal(400)
            expect(response.error).to.equal("Invalid Movie Data!")
        })
    });

    describe('deleteMovie()', function () {
        it("Should delete a movie by id successfully", function () {
            const movieIdToBeDeleted = '2'
            const response = movieService.deleteMovie(movieIdToBeDeleted)

            expect(response.message).to.equal("Movie deleted successfully.")
            expect(response.status).to.equal(200)

            const movies = movieService.getMovies().data
            const foundMovies = movies.filter(movies => movies.id === movieIdToBeDeleted)
            expect(foundMovies.length).to.equal(0)
        })
        it("Should return 404 for a non-existent movie id", function () {
            const movieIdToBeDeleted = '-2'
            const response = movieService.deleteMovie(movieIdToBeDeleted)

            expect(response.error).to.equal("Movie Not Found!")
            expect(response.status).to.equal(404)
        })
    });

    describe("updateMovie()", function () {
        it("Should update an existing movie successfully", function () {
            const updatedMovie = {
                id: "1",
                name: "Inception_2",
                genre: "Sci-Fi_2",
                year: 2010,
                director: "Christopher Nolan",
                rating: 8.8,
                duration: 148,
                language: "English",
                desc: "A thief who steals corporate secrets through the use of dream-sharing technology."
            }
            const response = movieService.updateMovie("Inception", updatedMovie)
            expect(response.status).to.equal(200)
            expect(response.message).to.equal("Movie updated successfully.")
            expect(movieService.movies).to.include(updatedMovie)
        })
        // Test: Should update an existing movie successfully
        // 1. Create an updated movie object with valid data.
        // 2. Update the movie by its name and check if the response status is 200.
        // 3. Verify that the success message is correct.
        // 4. Ensure that the updated movie is present in the movie list.
        it("Should return an error if the movie to update does not exist", function () {
            const updatedMovie = {
                id: "1",
                name: "Inception_2",
                genre: "Sci-Fi_2",
                year: 2010,
                director: "Christopher Nolan",
                rating: 8.8,
                duration: 148,
                language: "English",
                desc: "A thief who steals corporate secrets through the use of dream-sharing technology."
            }
            const response = movieService.updateMovie("Inception 4", updatedMovie)
            expect(response.status).to.equal(404)
            expect(response.error).to.equal("Movie Not Found!")
        })
        it("Should return an error if the new movie data is invalid", function () {
            const updatedMovie = {
                id: "1",
                name: "Inception_2",
                genre: "Sci-Fi_2",
                year: 2010,
                director: "Christopher Nolan",
                desc: "A thief who steals corporate secrets through the use of dream-sharing technology."
            }
            const response = movieService.updateMovie("Interstellar", updatedMovie)
            expect(response.status).to.equal(400)
            expect(response.error).to.equal("Invalid Movie Data!")
        })
    });
});