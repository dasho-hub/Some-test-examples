using Newtonsoft.Json.Linq;
using RestSharp;
using System.Net;

namespace ApiTests
{
    [TestFixture]
    public class BookTests : IDisposable
    {
        private RestClient client;
        private string token;
        private Random random;
        private string bookTitle;

        [SetUp]
        public void Setup()
        {
            client = new RestClient(GlobalConstants.BaseUrl);
            token = GlobalConstants.AuthenticateUser("john.doe@example.com", "password123");
            random = new Random();
            Assert.That(token, Is.Not.Null.Or.Empty, "Authentication token should not be null or empty");
        }
        // Tests are kept in order to be dynamic.
        [Test, Order(1)]
        public void Test_GetAllBooks()
        {
            //Arrange
            var getAllBooksRequest = new RestRequest("/book", Method.Get);

            //Act
            var getAllBooksResponse = client.Get(getAllBooksRequest);

            //Assert
            Assert.Multiple(() =>
            {
                Assert.That(getAllBooksResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "The getAllBooksResponse does not have correct code");
                Assert.That(getAllBooksResponse.Content, Is.Not.Null.Or.Empty, "getAllBooksResponse body/content is not correct");
                var books = JArray.Parse(getAllBooksResponse.Content);
                Assert.That(books.Type, Is.EqualTo(JTokenType.Array), "The getAllBooksResponse content is not array");
                Assert.That(books.Count, Is.GreaterThan(0), "Books array contains less than one book");
                foreach (var book in books)
                {
                    Assert.That(book["title"]?.ToString(), Is.Not.Null.Or.Empty, "title is not as expected");
                    Assert.That(book["author"]?.ToString(), Is.Not.Null.Or.Empty, "author is not as expected");
                    Assert.That(book["description"]?.ToString(), Is.Not.Null.Or.Empty, "description is not as expected");
                    Assert.That(book["price"]?.ToString(), Is.Not.Null.Or.Empty, "price is not as expected");
                    Assert.That(book["pages"]?.ToString(), Is.Not.Null.Or.Empty, "pages is not as expected");
                    Assert.That(book["category"]?.ToString(), Is.Not.Null.Or.Empty, "category is not as expected");
                }
            });
        }

        [Test, Order(2)]
        public void Test_GetBookByTitle()
        {
            //Arrange
            var expectedTitle = "The Great Gatsby";
            var expectedAuthor = "F. Scott Fitzgerald";
            var getRequest = new RestRequest("/book", Method.Get);
            //Act
            var response = client.Execute(getRequest);
            //Assert
            Assert.Multiple(() =>
            {
                Assert.That(response.StatusCode, Is.EqualTo(HttpStatusCode.OK), "Response code is not correct");
                Assert.That(response.Content, Is.Not.Null.Or.Empty, "Response content not as expected");
                var books = JArray.Parse(response.Content);
                var book = books.FirstOrDefault(b => b["title"]?.ToString() == expectedTitle);
                Assert.That(book, Is.Not.Null.Or.Empty, $"Book with {expectedTitle} does not exist");
                Assert.That(book["author"]?.ToString(), Is.EqualTo(expectedAuthor), "Author is not as expected");
            });
        }

        [Test, Order(3)]
        public void Test_AddBook()
        {
            //Arrange
            //Get all categories
            var getAllCategories = new RestRequest("/category", Method.Get);
            var getAllCategoriesResponse = client.Execute(getAllCategories);
            Assert.Multiple(() =>
            {
                Assert.That(getAllCategoriesResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "getAllCategoriesResponse code is not correct");
                Assert.That(getAllCategoriesResponse.Content, Is.Not.Null.Or.Empty, "getAllCategoriesResponse content not as expected");
            });
            var categories = JArray.Parse(getAllCategoriesResponse.Content);
            //Extract first category id
            var categoryId = categories.First()["_id"]?.ToString();
            //Create request for creating a book
            var createBookRequest = new RestRequest("/book", Method.Post);
            createBookRequest.AddHeader("Authorization", $"Bearer {token}");
            bookTitle = $"New_BOOK_{random.Next(999, 9999)}";
            var author = "Some Author";
            var description = "Some Description";
            var price = 14;
            var pages = 280;
            createBookRequest.AddJsonBody(new
            {
                title = bookTitle,
                author,
                description,
                price,
                pages,
                category = categoryId
            });
            //Act
            var createBookResponse = client.Execute(createBookRequest);
            //Assert
            Assert.Multiple(() =>
            {
                Assert.That(createBookResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "createBookResponse code is not correct");
                Assert.That(createBookResponse.Content, Is.Not.Null.Or.Empty, "createBookResponse content not as expected");
                var book = JObject.Parse(createBookResponse.Content);
                var bookId = book["_id"]?.ToString();
                //Get request for getting book by id
                var getByIdRequest = new RestRequest($"/book/{bookId}", Method.Get);
                var getByIdResponse = client.Execute(getByIdRequest);
                Assert.Multiple(() =>
                {
                    Assert.That(getByIdResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "getByIdResponse code is not correct");
                    Assert.That(getByIdResponse.Content, Is.Not.Null.Or.Empty, "getByIdResponse content not as expected");
                    var createdBook = JObject.Parse(getByIdResponse.Content);
                    Assert.That(createdBook["title"].ToString(), Is.EqualTo(bookTitle), "title of the extracted book doesn't match");
                    Assert.That(createdBook["author"].ToString(), Is.EqualTo(author), "author of the extracted book doesn't match");
                    Assert.That(createdBook["price"].Value<int>(), Is.EqualTo(price), "price of the extracted book doesn't match");
                    Assert.That(createdBook["pages"].Value<int>(), Is.EqualTo(pages), "pages of the extracted book don't match");
                    Assert.That(createdBook["category"].ToString(), Is.Not.Null.Or.Empty, "category of the extracted book is not correct");
                    Assert.That(createdBook["category"]?["_id"]?.ToString(), Is.EqualTo(categoryId), "category id of the extracted book is not correct");
                });
            });
        }

        [Test, Order(4)]
        public void Test_UpdateBook()
        {
            //Arrange
            var getRequest = new RestRequest("/book", Method.Get);
            var getResponse = client.Execute(getRequest);
            Assert.Multiple(() =>
            {
                Assert.That(getResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "Response code is not correct");
                Assert.That(getResponse.Content, Is.Not.Null.Or.Empty, "Response content not as expected");
            });
            //Locating our previously added book instead of "The Catcher in the Rye"
            var books = JArray.Parse(getResponse.Content);
            var book = books.FirstOrDefault(b => b["title"]?.ToString() == bookTitle);
            Assert.That(book, Is.Not.Null.Or.Empty, $"Book with title {bookTitle} does not exist");
            var bookId = book["_id"].ToString();
            var updateRequest = new RestRequest($"/book/{bookId}", Method.Put);
            updateRequest.AddHeader("Authorization", $"Bearer {token}");
            bookTitle = "Updated Book Title";
            var updatedAuthor = "Updated Author";
            updateRequest.AddJsonBody(new
            {
                title = bookTitle,
                author = updatedAuthor
            });
            //Act
            var updateRespone = client.Execute(updateRequest);
            //Assert
            Assert.Multiple(() =>
            {
                Assert.That(updateRespone.StatusCode, Is.EqualTo(HttpStatusCode.OK), "updateRespone code is not correct");
                Assert.That(updateRespone.Content, Is.Not.Null.Or.Empty, "updateRespone content not as expected");
                var updatedBook = JObject.Parse(updateRespone.Content);
                Assert.That(updatedBook["title"]?.ToString(), Is.EqualTo(bookTitle), "updated book title is incorrect");
                Assert.That(updatedBook["author"]?.ToString(), Is.EqualTo(updatedAuthor), "updated book author is incorrect");
            });
        }

        [Test, Order(5)]
        public void Test_DeleteBook()
        {
            //Arrange
            var getRequest = new RestRequest("/book", Method.Get);
            var getResponse = client.Execute(getRequest);
            Assert.Multiple(() =>
            {
                Assert.That(getResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "Response code is not correct");
                Assert.That(getResponse.Content, Is.Not.Null.Or.Empty, "Response content not as expected");
            });
            //Locating and deleting our previously added and updated book instead of "To Kill a Mockingbird"
            var books = JArray.Parse(getResponse.Content);
            var book = books.FirstOrDefault(r => r["title"]?.ToString() == bookTitle);
            Assert.That(book, Is.Not.Null.Or.Empty, $"book with title {bookTitle} does not exist");
            var bookId = book["_id"].ToString();
            var deleteRequest = new RestRequest($"/book/{bookId}", Method.Delete);
            deleteRequest.AddHeader("Authorization", $"Bearer {token}");
            //Act
            var deleteResponse = client.Execute(deleteRequest);
            Assert.Multiple(() =>
            {
                Assert.That(deleteResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "deleteResponse code is not correct");
                //requesting the deleted book should return null
                var verifyRequest = new RestRequest($"/book/{bookId}", Method.Get);
                var verifyResponse = client.Execute(verifyRequest);
                Assert.That(verifyResponse.Content, Is.EqualTo("null"));
            });
        }

        public void Dispose()
        {
            client?.Dispose();
        }
    }
}
