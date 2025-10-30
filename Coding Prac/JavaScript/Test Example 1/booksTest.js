import { expect } from "chai";
import { bookService } from "../functions/books.js";

describe("Book Service Tests", function() {

    describe("getBooks()", function() {
        it("Should return a status 200 and an array of books", function () {
            let response = bookService.getBooks()
            expect(response.status).to.equal(200)
            expect(response.data).to.be.an("array").that.has.lengthOf(3)
            expect(response.data[0]).to.include.keys("id", "title", "author", "year", "genre")
            expect(response.data[1]).to.include.keys("id", "title", "author", "year", "genre")
            expect(response.data[2]).to.include.keys("id", "title", "author", "year", "genre")
        })
        // Test: Should return a status 200 and an array of books
        // 1. Verify that the response status is 200.
        // 2. Check that the first book includes the required keys: 'id', 'title', 'author', 'year', 'genre'.

    });

    describe("addBook()", function() {
        it("Should add a new book successfully", function () {
            let newBook = {
                id: "4",
                title: "NEW BOOK",
                author: "NEW AUTHOR",
                year: 2024,
                genre: "NEW GENRE",
            }
            const response = bookService.addBook(newBook)
            expect(response.message).to.equal("Book added successfully.")
            expect(response.status).to.equal(201)
            const allBooks = bookService.getBooks().data
            expect(allBooks).to.include(newBook)
        })
        // Test: Should add a new book successfully
        // 1. Create a new valid book object.
        // 2. Verify the response status is 201 and the success message is correct.
        // 3. Verify that the newly added book is present in the book list.
        it("Should return status 400 when adding a book with missing fields", function () {
            let newBook = {
                id: "4",
                title: "NEW BOOK",
                author: "NEW AUTHOR",
                genre: "NEW GENRE"
            }
            const response = bookService.addBook(newBook)
            expect(response.error).to.equal("Invalid Book Data!")
            expect(response.status).to.equal(400)
        })
        // Test: Should return status 400 when adding a book with missing fields
        // 1. Create an invalid book object with missing fields.
        // 2. Check if the response status is 400 and the error message is "Invalid Book Data!".
    });

    describe("deleteBook()", function() {
        it("Should delete a book by id successfully", function () {
            const bookToDelete = "2"
            let response = bookService.deleteBook(bookToDelete)
            expect(response.message).to.equal("Book deleted successfully.")
            expect(response.status).to.equal(200)
            const allBooks = bookService.getBooks().data
            const foundBooks = allBooks.filter(book => book.id === bookToDelete)
            expect(foundBooks.length).to.equal(0)
        })
        // Test: Should delete a book by id successfully
        // 1. Add a book and then delete it by its ID.
        // 2. Verify the response status is 200 and the success message is correct.
        // 3. Ensure the book count returns the sum of the initial count of the books and the count of the added books from the tests
        it("Should return status 404 when deleting a book with a non-existent id", function () {
            const bookToDelete = "547"
            const response = bookService.deleteBook(bookToDelete)
            expect(response.error).to.equal("Book Not Found!")
            expect(response.status).to.equal(404)
        })
        // Test: Should return status 404 when deleting a book with a non-existent id
        // 1. Attempt to delete a book with a non-existent ID.
        // 2. Check that the response status is 404 and the error message is "Book Not Found!".
    });

    describe("updateBook()", function() {
        it("Should update a book successfully", function () {
            const oldId = "1"
            let newBook = {
                id: oldId,
                title: "UPDATED BOOK",
                author: "NEW AUTHOR",
                year: 2024,
                genre: "NEW GENRE",
            }
            const response = bookService.updateBook(oldId, newBook)
            expect(response.message).to.equal("Book updated successfully.")
            expect(response.status).to.equal(200)
            const allBooks = bookService.getBooks().data
            expect(allBooks).to.deep.include(newBook)
        })
        // Test: Should update a book successfully
        // 1. Create updated data for an existing book.
        // 2. Verify the response status is 200 and the success message is correct.
        // 3. Ensure that the updated book fields reflect the new data.
        it("Should return status 404 when updating a non-existent book", function () {
            const oldId = "4546"
            let newBook = {
                id: oldId,
                title: "UPDATED BOOK",
                author: "NEW AUTHOR",
                year: 2024,
                genre: "NEW GENRE",
            }
            const response = bookService.updateBook(oldId, newBook)
            expect(response.error).to.equal("Book Not Found!")
            expect(response.status).to.equal(404)
        })
        // Test: Should return status 404 when updating a non-existent book
        // 1. Attempt to update a book that doesn't exist.
        // 2. Check that the response status is 404 and the error message is "Book Not Found!".
        it("Should return an error if the new game data is invalid", function () {
            const oldId = "1"
            let newBook = {
                id: oldId,
                title: "UPDATED BOOK",
                author: "NEW AUTHOR"
            }
            const response = bookService.updateBook(oldId, newBook)
            expect(response.error).to.equal("Invalid Book Data!")
            expect(response.status).to.equal(400)
        })
        // Test: Should return status 400 when updating with incomplete book data
        // 1. Provide an incomplete book object with missing fields.
        // 2. Verify that the response status is 400 and the error message is "Invalid Book Data!".

    });
});