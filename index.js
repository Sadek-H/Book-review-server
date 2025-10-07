const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const PORT = process.env.PORT || 5000;
const authRoutes = require('./routes/auth');
const bookRouter = require('./routes/books');
const reviewRouter = require('./routes/reviews');
const Middleware = require('./Middleware/Auth');
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('MongoDB connected');
})
.catch(err => {
    console.error('MongoDB connection error:', err);
});

app.use('/api/auth', authRoutes);
app.use('/api/books', bookRouter, Middleware);
app.use('/api/reviews', reviewRouter, Middleware);


app.get("/", (req, res) => {
  res.send("Book Review Backend is running!");
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});