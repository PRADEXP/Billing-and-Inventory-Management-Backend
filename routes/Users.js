const express=require('express')
const userrouter = express.Router();
const Users=require('./Models/users')


userrouter.get('/get',async(req,res)=>{
    try {
        const userlist=await Users.find();
        res.status(200).json(userlist)
    } catch (error) {
        res.status(500).json("cant get")
        
    }
})
userrouter.get('/get/:id',async(req,res)=>{
    try {
        const ID=req.params.id
        const user=await Users.findById(ID);
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json("cant get")
        
    }
})
userrouter.post('/post', (req, res) => {
    try {
        const user=new Users(req.body);
        user.save();
        res.status(200).json(user);

    } catch (error) {
        res.status(500).send("can't save")
        
    }
}
)
userrouter.put('/put/:id',async(req,res)=>{
    try {
    const b=req.body
    const ID=req.params.id
    const chamgeuser=await Users.findByIdAndUpdate(ID,b,{new:true})
    res.status(200).json(chamgeuser)
        
    } catch (error) {
        res.status(500).send("cant change")
    }
    
})
userrouter.delete('/del/:id',async(req,res)=>{
    try {
    const ID=req.params.id
    const chamgeuser=await Users.findByIdAndDelete(ID)
    res.status(200).json(chamgeuser)
        
    } catch (error) {
        res.status(500).send("cant delete")
    }
})


module.exports=userrouter