
const express = require('express');
const axios = require('axios');
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Create a URL to fetch data via Axios
const booksURL = "http://localhost:5000/books-data";

public_users.post("/register", (req,res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res.status(400).json({message: "Username and password are required"});
  }
  if (isValid(username)) {
    return res.status(409).json({message: "User already exists"});
  }
  users.push({username: username, password: password});
  return res.status(200).json({message: "User successfully registered. Now you can login"});
});

// Get all books using Axios & async/await
public_users.get('/', async function (req, res) {
  try {
    const response = await axios.get(booksURL);
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({message: "Error retrieving books"});
  }
});

// Get book details based on ISBN using Axios & async/await
public_users.get('/isbn/:isbn', async function (req, res) {
  const isbn = req.params.isbn;
  try {
    const response = await axios.get(booksURL);
    const books = response.data;
    if (books[isbn]) {
      return res.status(200).json(books[isbn]);
    }
    return res.status(404).json({message: "Book not found"});
  } catch (error) {
    return res.status(500).json({message: "Error retrieving book"});
  }
});

// Get books based on author using Axios & async/await
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author;
  try {
    const response = await axios.get(booksURL);
    const books = response.data;
    const matching = {};
    for (const isbn in books) {
      if (books[isbn].author === author) {
        matching[isbn] = books[isbn];
      }
    }
    return res.status(200).json(matching);
  } catch (error) {
    return res.status(500).json({message: "Error retrieving books"});
  }
});

// Get all books based on title using Axios & async/await
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title;
  try {
    const response = await axios.get(booksURL);
    const books = response.data;
    const matching = {};
    for (const isbn in books) {
      if (books[isbn].title === title) {
        matching[isbn] = books[isbn];
      }
    }
    return res.status(200).json(matching);
  } catch (error) {
    return res.status(500).json({message: "Error retrieving books"});
  }
});

// Get book review using Axios & async/await
public_users.get('/review/:isbn', async function (req, res) {
  const isbn = req.params.isbn;
  try {
    const response = await axios.get(booksURL);
    const books = response.data;
    if (books[isbn]) {
      return res.status(200).json(books[isbn].reviews);
    }
    return res.status(404).json({message: "Book not found"});
  } catch (error) {
    return res.status(500).json({message: "Error retrieving reviews"});
  }
});

module.exports.general = public_users;