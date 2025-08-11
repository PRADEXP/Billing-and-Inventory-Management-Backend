const express=require('express')
const Product=require('./Models/product')
const productrouter = express.Router();



productrouter.get('/get',async(req,res)=>{
    try {
        const productlist=await Product.find();
        res.status(200).json(productlist)
    } catch (error) {
        res.status(500).json("cant get")
        
    }
})
productrouter.get('/get/:id',async(req,res)=>{
    try {
        const ID=req.params.id
        const product=await Product.findById(ID);
        res.status(200).json(product)
    } catch (error) {
        res.status(500).json("cant get")
        
    }
})
productrouter.post('/post', (req, res) => {
    try {
        const product=new Product(req.body);
        product.save();
        res.status(200).json(product);

    } catch (error) {
        res.status(500).send("can't save")
        
    }
}
)
productrouter.put('/put/:id',async(req,res)=>{
    try {
    const b=req.body
    const ID=req.params.id
    const chamgeproduct=await Product.findByIdAndUpdate(ID,b,{new:true})
    res.status(200).json(chamgeproduct)
        
    } catch (error) {
        res.status(500).send("cant change")
    }
    
})
productrouter.delete('/del/:id',async(req,res)=>{
    try {
    const ID=req.params.id
    const chamgeproduct=await Product.findByIdAndDelete(ID)
    res.status(200).json(chamgeproduct)
        
    } catch (error) {
        res.status(500).send("cant delete")
    }
})


module.exports=productrouter