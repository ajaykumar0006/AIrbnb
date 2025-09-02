// external module
const express = require('express')
const hostRouter = express.Router();

// local module
const hostController = require('../controllers/hostcontroller')

hostRouter.get('/addHome',hostController.getAddHome)
hostRouter.post('/addHome', hostController.postAddHome)

hostRouter.get('/edit',hostController.gethostEdit)

hostRouter.get('/edit-home/:homeId', hostController.getEditHome)

hostRouter.post('/update-home/:homeId', hostController.postUpdateHome);

hostRouter.post('/delete-home/:homeId', hostController.deleteHome);

exports.hostRouter = hostRouter
