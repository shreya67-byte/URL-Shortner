const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimiter = require('./middleware/rateLimiter');
const urlRoutes = require('./routes/urlRoutes');
const errorHandler = require('./middleware/errorMiddleware');

const app = express();

app.use(helmet());
app.use(express.json());
app.use(morgan('combined'));
app.use(rateLimiter);

// API routes
app.use('/api', urlRoutes);

// Redirect route (catch short codes)
app.use('/:shortCode', require('./controllers/urlController').redirect);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ message: 'Not Found' });
});

// Centralized error handler
app.use(errorHandler);

module.exports = app;
