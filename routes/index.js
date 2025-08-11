const express=require('express')
const home=require('./HomePage')
const signup=require('./Signup')
const UserPage=require('./Users')
const Product=require('./Product')
const Sales=require('./Slaes')

const app=express()
app.get('/',(req,res)=>{
    res.send("HEllo world")
})
app.use('/homepage',home)
app.use('/signup',signup)
app.use('/user',UserPage)
app.use('/product',Product)
app.use('/sales',Sales)
module.exports=app;