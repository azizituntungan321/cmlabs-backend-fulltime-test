const express = require('express');
const { crawlHandler } = require('../controllers/crawl.controller');

const router = express.Router();

router.post('/crawl', crawlHandler);

module.exports = router;