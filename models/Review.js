const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    text: { type: String, required: true },
    rating: {type : Number, required: true, min: 1, max: 5},
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
})
module.exports = mongoose.model("Review", reviewSchema);