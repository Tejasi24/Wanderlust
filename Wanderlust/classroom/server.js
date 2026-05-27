const express = require('express');
const app = express();
const users = require("./routes/user.js");
const session = require("express-session")
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
const sessionOptions = {
    secret: "lvusumedh",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: + 7 * 24 * 60 * 60 * 1000,
    },
}
app.use(session(sessionOptions))
app.use(flash());

app.get("/test", (req, res) => {
    res.send("Test successfull");
})
app.get("/register", (req, res) => {
    let {name = "anonymous"} = req.query;
    req.session.name = name;
    req.flash("success", "user registered successfully");
    res.redirect("/hello");
    // res.send(`hey ${name}`);
})
app.get("/hello", (req, res) => {
    res.locals.messages = req.flash("success");
    res.render("page.ejs", {name: req.session.name, msg: req.flash("success")});

})
// app.get("/reqcount", (req, res) => {
//     if(req.session.count){
//     req.session.count++;
//     }else{
//         req.session.count = 1;
//     }
//     res.send(`you sent a request ${req.session.count} times`);
// })
app.listen(3000, () => {
    console.log("Server is listening on port 8080");
})