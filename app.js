const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const routes = require('./src/routes');
const errorHandler = require('./src/middlewares/errorHandler');
const swaggerSetup = require('./swagger');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api', routes);
swaggerSetup(app);

// siempre al final
app.use(errorHandler);

module.exports = app;
