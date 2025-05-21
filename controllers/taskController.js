const { sequelize } = require("../config/database");
const Task = require("../models/Task");
const { Op } = require("sequelize");

//create new task associated with current logged-in-user
exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, userId: req.userId });
    res.status(201).json(task);
  } catch (err) {
    //pass error to error-handling middleware
    next(err);
  }
};

//getting all tasks associated with current logged-in-user
exports.getTasks = async (req, res, next) => {
  try {
    //Destructuring filter and sort query parameter
    const { priority, status, dueDateFrom, dueDateTo, sortBy } = req.query;
    const where = { userId: req.userId };
    
    //filtering with filter parameter
    if (priority) where.priority = priority;
    if (status) where.status = status;
    if (dueDateFrom && dueDateTo) {
      where.dueDate = {
        [Op.between]: [new Date(dueDateFrom), new Date(dueDateTo)],
      };
    }

    // Default sort by dueDate ascending
    let order = sortBy ? [[sortBy, "ASC"]] : [["dueDate", "ASC"]];

    //sort with priority ['high','medium','low']
    if (sortBy == "priority") {
      order = [
        [
          sequelize.literal(`CASE 
             WHEN priority = 'high' THEN 1 
             WHEN priority = 'medium' THEN 2 
             WHEN priority = 'low' THEN 3 
             END`),
          "ASC",
        ],
      ];
    }

    //retrive filtered and sorrted task from database
    const tasks = await Task.findAll({ where, order });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

//get details of a task associated with logged-in-user
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId },
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

//update a task for a id associated with logged-in-user
exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId },
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    await task.update(req.body);//update task with reqbody
    res.json(task);
  } catch (err) {
    next(err);
  }
};

//delete a task for given id associated with logged-in-user
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId },
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    await task.destroy();//delete task from database
    res.json({ message: "Task deleted" });
  } catch (err) {
    next(err);
  }
};
