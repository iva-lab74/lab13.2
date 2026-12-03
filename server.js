
//needs to be read first 
require('dotenv').config();

const express = require('express');
//our exported function
const connectDB = require('./db/connection');
//router
const bookRoutes = require('./routes/Routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/books', bookRoutes);

const start = async () => {
    await connectDB();
    app.listen(PORT, () => console.log(`running on http://localhost:${PORT}`));

};

//DB reachable 
start();


