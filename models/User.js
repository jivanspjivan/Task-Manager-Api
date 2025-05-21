const { DataTypes } = require('sequelize');//import sequelize DataType to add in filds;
const { sequelize } = require('../config/database');//import sequlize instance to connect db;

//schema for user model 
const User = sequelize.define('User', {
  username: { type: DataTypes.STRING, allowNull: false, unique: true },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false }
}, {});

module.exports = User; //extracting User model for adding logic in authController
