const express = require('express');//import express module
const app = express();//initialize express app
const dotenv = require('dotenv');//import dotenv to load env variable from .env file
const { sequelize } = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');
const authMiddleware = require('./middleware/authMiddleware');

dotenv.config();//load env variable

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/tasks', authMiddleware, taskRoutes);

//global error handling las middleware
app.use(errorHandler);

const PORT = process.env.PORT || 3000;//default port 3000

//check connection with database
sequelize.authenticate()
  .then(() => console.log('PostgreSQL connected'))
  .catch(err => console.error('Unable to connect to DB:', err));

//sync all models with db and start server;
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

  
