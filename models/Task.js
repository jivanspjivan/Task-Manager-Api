const { DataTypes } = require('sequelize');//import datatype to define field type
const { sequelize } = require('../config/database');//import sequelize instance to connect db
const User = require('./User');

//defining task model and schema
const Task = sequelize.define('Task', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  priority: { type: DataTypes.ENUM('low', 'medium', 'high'), allowNull: false },
  dueDate: { type: DataTypes.DATE, allowNull: false },
  status: { type: DataTypes.ENUM('pending', 'completed'), allowNull: false }
});

Task.belongsTo(User, { foreignKey: 'userId' });//set up relationship a task belong to a user 
User.hasMany(Task, { foreignKey: 'userId' });//set up relationship user can have many tasks

module.exports = Task; // export for use in task controler to have logic on task model