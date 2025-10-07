const express = require('express');
const Book = require('../models/Book');
const router = express.Router();

router.post('/', async (req, res) => {
    const { title, author, description, genre, year } = req.body;

    const newBook = new Book({ title, author, description, genre, year });
    await newBook.save();
    res.status(201).json(newBook);

});

router.get('/', async (req, res) => {
   const books = await Book.find();
   res.json(books);

});

router.get('/:id', async (req, res) => {
    const  id = req.params.id;
    const book = await Book.findById(id);
    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
});

module.exports = router;