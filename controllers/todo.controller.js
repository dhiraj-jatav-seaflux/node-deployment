const mongoose = require('mongoose');
const Todo = require('../models/todo.model');

exports.getTodos = async (req,res,next) =>{
    const todos = await Todo.find();

    if(!todos){
        return res.render('home',{
            todos:[]
        });
    }

    res.render('home',{
        todos:todos
    });
}