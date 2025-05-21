const express = require('express');

//create new router object
const router = express.Router();
const { register, login } = require('../controllers/authController');//import register and login logic from(authController)


router.post('/register', register);//path (POST /auth/register);
router.post('/login', login);//path (POST /auth/login);

module.exports = router;