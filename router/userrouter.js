const express = require('express');
const { reg, loginF, register, dashboard, login, logout } = require('../controller/usercontroller');

const userRouter = express.Router()
userRouter.get("/", reg)
userRouter.post("/register", register)
userRouter.get("/loginF", loginF)
userRouter.post("/login", login)
userRouter.get("/dashboard", dashboard)
userRouter.get("/logout",logout)


module.exports = userRouter
