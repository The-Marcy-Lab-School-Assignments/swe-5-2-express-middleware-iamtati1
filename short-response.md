# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will each be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content per question.

---

## Question 1: Express vs `node:http`

Express is described as a framework that "wraps" `node:http`. What does that mean? Compare how you would handle a `GET /api/users` request in `node:http` versus in Express. What does Express do for you automatically that you had to write manually with `node:http`?

**Your answer here**:
When the Express framework wraps `node:http`, it performs as a helper to provide abstraction, helpers, and structure automatically so that we don't have to do everything manually which can be tedious and repetitive. http is still being ran behind the scenes but now it's more productive.

With `node:http`: we have to check the methods, url, manually set things like the status code and headers, convert JS to JSON and call it at the end. Adding Express cuts down a decent amount of work by making this process much cleaner.

For example:

`node:http`: 
- manually check `req.method`
- manually check `req.url`
- Set headers
- Stringify JSON
- End responses
- Parse query strings and request bodies

`Express`:
- `app.get("/api/users")` automatically matches:
- HTTP method
- Define routes `(app.get())`
- Use `res.json()` for automatic JSON responses
- Get built-in routing and middleware
- Access parsed `req.params`, `req.query`, and `req.body`.


---

## Question 2: Endpoints, Controllers, and Middleware

What are **controllers** and **middleware** in Express? What are each responsible for and how do they work together to handle incoming requests?

**Your answer here**:
`Middleware` runs first and is used to process the request, such as parsing JSON, validating input, logging information, or handling errors. Once the request passes through middleware, the `controller` executes the main business logic for that route, such as retrieving or updating data. In short, middleware prepares and controls the flow of the request, while the controller produces and sends the final response.

---

## Question 3: Query Strings and Route Parameters

How are **query strings** and **route parameters** similar? How are they different? In your answer, provide an example of when you would use each.

**Your answer here**:
***Query strings*** and ***route parameters*** both allow clients to send additional data to the server through the URL and are accessed in Express using req.query and req.params.

 **Route parameters** are dynamic segments embedded in the URL path and are typically used to identify a specific resource, such as /api/users/:id to retrieve a user by ID.

 **Query strings** are appended after a ? as key-value pairs and are generally used for filtering, sorting, or modifying results. In short, route parameters specify which resource is being requested, while query strings adjust how the data is returned.

---

## Question 4: Same-Origin Requests

For API fetch calls from a client-side application, explain the difference between fetching from endpoints with relative paths like `/api/quotes` and fetching from endpoints with a full URL like `https://dog.ceo/api/breeds/image/random`. Why do we not send a fetch using a url like `http://localhost:8080/api/quotes`?

**Your answer here**:
When a client uses a relative path like `/api/quotes`, the browser sends the request to the same origin that served the frontend, meaning the same domain, protocol, and port. This makes the request environment agnostic, so it works both locally and in production without changing the code. 

In contrast, a full URL such as `https://dog.ceo/api/breeds/image/random` explicitly targets an external server on a different origin. We avoid using `http://localhost:8080/api/quotes` because localhost refers to the user’s own machine, which only works during local development. In production, that address would not point to the deployed server, so relative paths ensure the application remains portable and correctly configured.