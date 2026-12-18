const express = require('express');
const session = require('express-session');
const methodOverride = require('method-override');
const { connectDB } = require('./db');
const userRouter = require('./router/userrouter');
const bookRouter = require('./router/bookrouter');
const app = express()

connectDB()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.set("view engine", "ejs")
app.use(session({
    secret: "test",
    resave: false,
    saveUninitialized: false
}))
app.use(methodOverride("_method"))
app.use("/", userRouter)
app.use("/", bookRouter)
app.listen(3000, () => {
    console.log("running...");

})
