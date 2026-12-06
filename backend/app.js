const express = require('express');
const path = require('path');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
const port = process.env.PORT || 3000;

// Parse standard HTML form submissions before processing booking routes.
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(express.json({ limit: '10kb' }));
app.use(bookingRoutes);
app.use(express.static(path.join(__dirname, '../frontend')));

// Return a useful error instead of exposing server implementation details.
app.use((err, req, res, next) => {
  const status = err.status === 400 || err.status === 413 ? err.status : 500;
  res.status(status).json({ message: status === 500 ? 'Server error. Please try again.' : 'Invalid or oversized request.' });
});

if (require.main === module) {
  app.listen(port, () => console.log(`Student center running at http://localhost:${port}`));
}
module.exports = app;
