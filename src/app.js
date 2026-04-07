const express = require('express');
const routes = require('./routes/crawl.route');

const app = express();

app.use(express.json());

app.use('/api', routes);

module.exports = app;