const bcryptjs = require('bcryptjs');
const userModel = require("../model/usermodel");
const bookModel = require('../model/bookmodel');

const reg = async (req, res) => {
    res.render("register")
}

const register = async (req, res) => {
    try {
        const { uname, email, password } = req.body
        const hashPassword = await bcryptjs.hash(password, 10)
        await userModel.create({ uname, email, password: hashPassword })
        res.redirect("/loginF")
    } catch (error) {
        console.log(error);
    }
}

const loginF = async (req, res) => {
    res.render("login")
}

const login = async (req, res) => {
    try {
        const { uname, password } = req.body
        const user = await userModel.findOne({ uname })
        if (user && await bcryptjs.compare(password, user.password)) {
            req.session.uname = req.body.uname
            res.redirect("/dashboard")
        } else {
            res.redirect("/login")
        }
    } catch (error) {
        console.log(error);

    }
}
const dashboard = async (req, res) => {
    try {
        const book = await bookModel.find()
        res.render("dashboard", { uname: req.session.uname, book })

    } catch (error) {
        console.log(error);

    }
}
const logout = async (req, res) => {
    try {
        req.sesion.destroy(() => {
            res.redirect("/loginF")
        })
    } catch (error) {
        console.log(error);

    }
}
module.exports = { reg, register, loginF, login, dashboard, logout }