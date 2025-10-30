using Newtonsoft.Json.Linq;
using RestSharp;
using System.Net;

namespace ApiTests
{
    [TestFixture]
    public class BookCategoryTests : IDisposable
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

            Assert.That(token, Is.Not.Null.Or.Empty, "Authentication token should not be null or empty");
            random = new Random();
        }

        [Test]
        public void Test_BookCategoryLifecycle()
        {
            // Step 1: Create a new book category
            //randomizing category title instead of using "Fictional Literature"
            bookTitle = $"categorytitle{random.Next(999, 9999)}";
            var createRequest = new RestRequest("category", Method.Post);
            createRequest.AddHeader("Authorization", $"Bearer {token}");
            createRequest.AddJsonBody(new { title = bookTitle });
            var createResponse = client.Execute(createRequest);
            Assert.That(createResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "Response code is not correct");
            var createdCategory = JObject.Parse(createResponse.Content);
            Assert.That(createdCategory["_id"]?.ToString(), Is.Not.Null.Or.Empty, "category Id is not correct");
            Assert.That(createdCategory["title"]?.ToString(), Is.EqualTo(bookTitle), "category title is not correct");
            // Step 2: Retrieve all book categories and verify the newly created category is present
            var getAllCategoriesRequest = new RestRequest("category", Method.Get);
            var getAllCategoriesResponse = client.Execute(getAllCategoriesRequest);
            Assert.Multiple(() =>
            {
                Assert.That(getAllCategoriesResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "Response code is not correct");
                Assert.That(getAllCategoriesResponse.Content, Is.Not.Null.Or.Empty, "Response content is not as expected");
                var categories = JArray.Parse(getAllCategoriesResponse.Content);
                Assert.That(categories.Type, Is.EqualTo(JTokenType.Array), "Should return array but didn't.");
                Assert.That(categories.Count, Is.GreaterThan(0), "categories array should have at least 1");
                var addedCategory = categories?.FirstOrDefault(b => b["title"]?.ToString() == bookTitle);
                Assert.That(addedCategory["title"]?.ToString(), Is.Not.Null.Or.Empty, "category title not as expected");
                Assert.That(addedCategory["_id"]?.ToString(), Is.EqualTo(createdCategory["_id"]?.ToString()), "category id not as expected");
            });
            // Step 3: Update the category title
            var categoryId = createdCategory["_id"]?.ToString();
            var editRequest = new RestRequest($"category/{categoryId}", Method.Put);
            //again, using our book title instead of "Updated Fictional Literature" here
            bookTitle = $"updated_{bookTitle}";
            editRequest.AddHeader("Authorization", $"Bearer {token}");
            editRequest.AddJsonBody(new { title = bookTitle });
            var editResponse = client.Execute(editRequest);
            Assert.That(editResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "Response code is not correct");
            // Step 4: Verify that the category details have been updated
            var verifyRequest = new RestRequest($"category/{categoryId}", Method.Get);
            var verifyResponse = client.Execute(verifyRequest);
            Assert.That(verifyResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "Response code is not correct"); 
            Assert.That(verifyResponse.Content, Is.Not.Null.Or.Empty, "Response content is not as expected"); 
            var editedBook = JObject.Parse(verifyResponse.Content);
            Assert.That(editedBook["title"]?.ToString() == bookTitle, "category title is incorrect");
            // Step 5: Delete the category and validate it's no longer accessible
            var deleteRequest = new RestRequest($"category/{categoryId}", Method.Delete);
            deleteRequest.AddHeader("Authorization", $"Bearer {token}");
            var deleteResponse = client.Execute(deleteRequest);
            Assert.That(deleteResponse.StatusCode, Is.EqualTo(HttpStatusCode.OK), "Response code is not correct");
            // Step 6: Verify that the deleted category cannot be found
            var deleteVerifyRequest = new RestRequest($"category/{categoryId}", Method.Get);
            var deleteVerifyResponse = client.Execute(deleteVerifyRequest);
            Assert.That(deleteVerifyResponse.Content, Is.EqualTo("null"), "deleted category should be null");
        }

        public void Dispose()
        {
            client?.Dispose();
        }
    }
}
