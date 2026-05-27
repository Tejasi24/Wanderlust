const express = require('express');
const router = express.Router();
router.get("/users", (req, res) => {
    res.send("get for users");
})
router.get("/users/:id", (req, res) => {
    res.send("get for show users");
})
router.post("/users", (req, res) => {
    res.send("post for users");
})

module.exports = router;