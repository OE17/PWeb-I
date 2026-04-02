const express = require('express');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

const path = require('path');

// Middleware to parse JSON payloads
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serve the simplified testing frontend
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Mount API routes under /v1 prefix
app.use('/v1', routes);

// Global Error Handler (must be the last middleware)
app.use(errorHandler);

module.exports = app;
