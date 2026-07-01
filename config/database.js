const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "association_db",
  "root",
  "Indian@2040",
  {
    host: "localhost",
    dialect: "mysql"
  }
);

module.exports = sequelize;