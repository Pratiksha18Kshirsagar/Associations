const express = require("express");
const router =express.Router();
const {getUserWithPosts,createUserWithPosts} = require("../controllers/userController");

router.get("/users/:id" ,getUserWithPosts);
router.post("/users" , createUserWithPosts);


module.exports = router;