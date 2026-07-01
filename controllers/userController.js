const User = require("../models/user");
const Post = require("../models/post");


// Create User
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};


// Create Post for a User
exports.createPost = async (req, res) => {
  try {
    const userId = req.params.userId;

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const post = await Post.create({
      title: req.body.title,
      content: req.body.content,
      UserId: userId
    });

    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};


// Get User with Posts
exports.getUserPosts = async (req, res) => {
  try {
    const user = await User.findByPk(
      req.params.userId,
      {
        include: Post
      }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};