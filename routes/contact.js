const express = require('express');
const {contactHandler} = require('../controllers/contact')
const router = express.Router();

router.post('/contact',contactHandler)

module.exports = router;