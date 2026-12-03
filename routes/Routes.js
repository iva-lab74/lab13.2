const express = require('express');
const router = express.Router();
const Book = require('../models/Books');


//post, sends bad request 

router.post('/', async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json(book);
    } catch (error) {
        res.status(400).json({ error: err.message });
    }
});

//reading request, 500 for server error , 

router.get('/', async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ error: err.message });
    }
});

//finding a particular book , throw error if nothing found

router.get('/:id', async (req,res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ error: 'Not Found' });
        }
        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({ error: err.message });
    }
});