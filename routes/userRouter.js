// core module
const path = require('path')

// external module
const express = require('express')
const router = express.Router();

// local module
const storeController = require('../controllers/storecontroller')

router.get('/',storeController.getHome)

router.get('/homeList',storeController.getHomeList)

router.get('/homes/:homeId',storeController.gethomedetails)

router.post('/yourBookings',storeController.createBookings)
router.get('/yourBookings',storeController.getBookings)

module.exports = router; 