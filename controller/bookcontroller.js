const bookModel = require("../model/bookmodel")

const addBook = async (req, res) => {
    res.render("add")
}

const add = async (req, res) => {
    try {
        const { title, author, isbn, category, price } = req.body
        await bookModel.create({ title, author, isbn, category, price })
        res.redirect("/dashboard")
    } catch (error) {
        console.log(error);

    }
}

const editBook = async (req, res) => {
    const result = await bookModel.findById(req.params.id)
    res.render("edit", { result })
}

const edit = async (req, res) => {
    try {
        await bookModel.findByIdAndUpdate(req.params.id, req.body)
        res.redirect("/dashboard")
    } catch (error) {
        console.log(error);
    }
}
const deleteBook = async (req, res) => {
    try {
        await bookModel.findByIdAndDelete(req.params.id)
        res.redirect("/dashboard")
    } catch (error) {
        console.log(error);

    }
}
module.exports = { addBook, add, editBook, edit, deleteBook }