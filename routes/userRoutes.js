const express = require("express");
const router = express.Router();

const userController =
  require("../controllers/userController");

router.post(
  "/users",
  userController.createUser
);

router.post(
  "/users/:userId/posts",
  userController.createPost
);

router.get(
  "/users/:userId/posts",
  userController.getUserPosts
);

module.exports = router;