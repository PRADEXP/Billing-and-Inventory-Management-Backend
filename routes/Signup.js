const express=require('express')
const Manager=require('./Models/managerlogin')
const Employee=require('./Models/employlogin')

const signuprouter=express();
signuprouter.get('/get',(req,res)=>{
    res.send("signup")
})
signuprouter.post('/manager',async(req,res)=>{
    try{
        const manager=new Manager(req.body)
        await manager.save();
        res.status(200).json(manager)
    }
    catch(err){
        console.error(err)
        res.status(500).json("wrong")
    }
})
signuprouter.post('/employee',async(req,res)=>{
    try{
        const employee=new Employee(req.body)
        await employee.save();
        res.status(200).json(employee)
    }
    catch(err){
        console.error(err)
        res.status(500).json("wrong")
    }
})
module.exports=signuprouter;