const express = require('express');
const routes = require('./routes/route');

const app = express();

app.use(express.json());

app.use('/api', routes);

module.exports = app;