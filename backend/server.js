// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const routerauth = require("./routes/authRoutes");
const routerchallenge = require("./routes/challengeRoutes");

connectDB();

app.use(cors());
app.use(express.json());
app.use('/api/auth', routerauth);
app.use("/api/challenges", routerchallenge);

app.use('/uploads', express.static('uploads')); // servir les images

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));