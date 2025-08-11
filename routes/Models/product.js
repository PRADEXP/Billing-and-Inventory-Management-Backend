const mongoose=require('mongoose')
const schema=new mongoose.Schema({
    name:String,
    total:String,
    price:String
})
const Model=mongoose.model('product',schema);
module.exports=Model;