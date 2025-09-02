const express = require('express');
const authRouter = express.Router();

const authController = require('../controllers/authController');

authRouter.get('/login',authController.getLogin);
authRouter.post('/login',authController.postLogin);


authRouter.get('/signup',authController.getsignup);
authRouter.post('/logout',authController.postLogout);


authRouter.post('/signup',authController.postsignup);
module.exports =  authRouter;