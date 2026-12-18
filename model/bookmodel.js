const mongoose = require('mongoose');

const bookSchema = mongoose.Schema({
    title: {
        type: String,
        minlength: 3,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    isbn: {
        type: String,
        required: true,
        unique: true
    },
    category: {
        type: String,
        enum: ["story", "poems", "comics"],
        required: true

    },
    price: {
        type: Number,
        min: 1,
        required: true
    }
}, { timestamps: true })

const bookModel = mongoose.model("book", bookSchema)
module.exports = bookModel