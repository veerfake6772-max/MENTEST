const express = require('express');
const { addBook, add, edit, editBook, deleteBook } = require('../controller/bookcontroller');

const bookRouter = express.Router()
bookRouter.get("/addBook", addBook)
bookRouter.post("/add", add)
bookRouter.get("/editBook/:id", editBook)
bookRouter.patch("/edit/:id", edit)
bookRouter.delete("/delete/:id", deleteBook)

module.exports = bookRouter