const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 8080;

// Data — do not modify
const quotes = [
  { id: 1, author: 'Marie Curie', topic: 'science', text: 'Nothing in life is to be feared, it is only to be understood.' },
  { id: 2, author: 'Albert Einstein', topic: 'science', text: 'Imagination is more important than knowledge.' },
  { id: 3, author: 'Carl Sagan', topic: 'science', text: 'Somewhere, something incredible is waiting to be known.' },
  { id: 4, author: 'Maya Angelou', topic: 'leadership', text: "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel." },
  { id: 5, author: 'Nelson Mandela', topic: 'leadership', text: "It always seems impossible until it's done." },
  { id: 6, author: 'Toni Morrison', topic: 'leadership', text: 'If you have some power, then your job is to empower somebody else.' },
  { id: 7, author: 'Plato', topic: 'philosophy', text: 'Wise men speak because they have something to say; fools because they have to say something.' },
  { id: 8, author: 'Aristotle', topic: 'philosophy', text: "The more you know, the more you realize you don't know." },
  { id: 9, author: 'Frida Kahlo', topic: 'art', text: 'I never painted dreams. I painted my own reality.' },
  { id: 10, author: 'Leonardo da Vinci', topic: 'art', text: 'Simplicity is the ultimate sophistication.' },
];

// TODO: Define middleware here

// 1. logRoutes — logs the HTTP method, URL, and timestamp for every request, then calls next()
const logRoutes = (req, res, next) => {
  const time = new Date().toLocaleString();
  console.log(`${req.method}: ${req.originalUrl} - ${time}`);
  next();
};
app.use(logRoutes);
// 2. express.static() — generates middleware that serves files from the frontend/ folder
//    Use path.join(__dirname, '../frontend') to construct the absolute path
app.use(express.static(path.join(__dirname, "frontend")));

// TODO: Register middleware with app.use() before the controllers

const users = [
  { id: 1, name: "Tatiana" }
];
const serveUsers = (req, res) => {
  res.json(users);
};
app.get('/api/users', serveUsers);

const serveHello = (req, res) => {
  res.json({ message: "Hello!" });
};
app.get('/api/hello', serveHello);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html"));
});
const serve404 = (req, res) => {
  res.status(404).json({ error: `Not found: ${req.originalUrl}` });
};



// GET /api/quotes
// GET /api/quotes/:id







// Endpoints


// captures ALL unhandled requests





// TODO: Define controllers here
const listQuotes = (req, res) => {
  const { topic } = req.query;

  if (topic) {
    const filtered = quotes.filter(
      quote => quote.topic.toLowerCase() === topic.toLowerCase()
    );
    return res.json(filtered);
  }

  res.json(quotes);
};

// GET /api/quotes/:id
const getQuote = (req, res) => {
  const id = Number(req.params.id);

  const quote = quotes.find(q => q.id === id);

  if (!quote) {
    return res.status(404).json({
      error: `No quote with id ${id}`
    });
  }

  res.json(quote);
};
// listQuotes — sends all quotes as JSON
//   If the request includes a ?topic= query string, send only quotes with a matching topic

// getQuote — sends a single quote whose id matches req.params.id
//   If no matching quote is found, respond with 404 and { error: 'No quote with id <id>' }



// TODO: Register endpoints here


// GET /api/quotes
app.get("/api/quotes", listQuotes);

// GET /api/quotes/:id
app.get("/api/quotes/:id", getQuote);


app.use((req, res) => {
  res.status(404).json({
    error: `Not found: ${req.originalUrl}`
  });
});
// TODO: Add a catch-all fallback that responds with 404 and { error: 'Not found: <url>' }
// Use app.use() and place it after all other routes

//start server
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});