const express = require("express");
const sequelize = require("./config/database");

const User = require("./models/user");
const Post = require("./models/post");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());


// One User has many Posts
User.hasMany(Post);

// One Post belongs to one User
Post.belongsTo(User);

app.use(userRoutes);

sequelize
  .sync()
  .then(() => {
    console.log("Database Synced");

    app.listen(3000, () => {
      console.log("Server running on port 3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });