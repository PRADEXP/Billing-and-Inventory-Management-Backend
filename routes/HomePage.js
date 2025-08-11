const express=require('express')
const Employee=require('./Models/employlogin')
const manager=require('./Models/managerlogin')

const homepagerouter=express()
homepagerouter.get('/employeelogin',async(req,res)=>{
    try {
        const employeelist=await Employee.find()
        console.log(employeelist);
        res.status(200).json(employeelist)  
    } catch (error) {
        res.status(500).json("worng")  
        
    }

    
})
homepagerouter.get('/managerlogin',async(req,res)=>{
   try {
        const managerlist=await manager.find()
        console.log(managerlist);
        res.status(200).json(managerlist)  
    } catch (error) {
        res.status(500).json("worng")  
        
    }
})
module.exports=homepagerouter;