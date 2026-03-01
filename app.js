require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose')

const todoRoute = require('./routes/todo.route');

const app = express();

app.set('views','views');
app.set('view engine','ejs')

app.use(express.urlencoded({extended:false}));
app.use(express.json())
app.use(express.static('public'))

app.use(todoRoute);

const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log('Connected to MongoDb')
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`)
    })
}).catch(err=>console.log(err))
