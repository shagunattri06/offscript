// Entry point: starts Express, connects to MongoDB, wires up routes
require('dotenv').config();
const path = require('path');
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const projectRoot = path.join(__dirname, '..');

app.use(express.json());

// API
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

// Website files (only these folders are public, so .env stays private)
app.use('/frontend', express.static(path.join(projectRoot, 'frontend')));
app.use('/assets', express.static(path.join(projectRoot, 'assets')));
app.use('/data', express.static(path.join(projectRoot, 'data')));
app.get(['/', '/index.html'], (req, res) => res.sendFile(path.join(projectRoot, 'index.html')));
app.get(['/signup', '/signup.html'], (req, res) => res.sendFile(path.join(projectRoot, 'signup.html')));
app.get(['/login', '/login.html'], (req, res) => res.sendFile(path.join(projectRoot, 'login.html')));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log('Server running on http://localhost:' + PORT));
});
