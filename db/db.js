const mongoose = require('mongoose');

const db = ()=>{
    mongoose.connect('mongodb://localhost:27017/Authentication').then(()=>{console.log('db Connected..');}).catch((err)=>console.log("err",err))
}

module.exports = db;