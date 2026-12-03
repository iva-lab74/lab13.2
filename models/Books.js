const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },
    isbn: {
        type: String,
        unique: true,
    },
    publishedDate: {
        type: Date,
    },
    inStock: {
        type: Boolean,
        default: true,
    },
});

module.exports = mongoose.model('Book', schema);