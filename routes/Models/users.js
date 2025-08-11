const mongoose=require('mongoose')
const schema=new mongoose.Schema({
    name:String,
    money:Number
})
const Model=mongoose.model('users',schema);
module.exports=Model;