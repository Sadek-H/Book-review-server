const express = require('express');
const Review = require('../models/Review');
const router = express.Router();

router.post('/', async (req, res) => {
   const { newReview , bookId } = req.body;
    const { text, rating } = newReview;
    const newReviewEntry = new Review({ text, rating, bookId });
    await newReviewEntry.save();
    res.status(201).json(newReviewEntry);

})

router.get('/:id', async (req, res) => {
    const bookId = req.params.id;
    const reviews = await Review.find({ bookId });
    res.json(reviews);
});


router.delete('/:id', async (req, res) => {
 
    const id = req.params.id;
    const result = await Review.deleteOne({ _id: id });
  res.send(result)
 
});
module.exports = router;
