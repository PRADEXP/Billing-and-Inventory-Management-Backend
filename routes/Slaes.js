const express = require('express');
const salerouter = express.Router();
const Sales = require('./Models/sales');

// Get all sales
salerouter.get('/get', async (req, res) => {
    try {
        const Saleslist = await Sales.find();
        res.status(200).json(Saleslist);
    } catch (error) {
        console.error('Error fetching sales:', error.message);
        res.status(500).json("Can't get sales");
    }
});

// Create a new sale
salerouter.post('/post', async (req, res) => {
    try {
        const sales = new Sales(req.body);
        const savedSales = await sales.save();
        res.status(201).json(savedSales);
    } catch (error) {
        console.error('Error saving sales:', error.message);
        res.status(400).send("Can't save");
    }
});

// Delete all sales
salerouter.delete('/del', async (req, res) => {
  try {
    const deleted = await Sales.deleteMany({});
    res.status(200).json({ message: "All sales deleted", result: deleted });
  } catch (error) {
    console.error('Error deleting sales:', error.message);
    res.status(500).send("Can't delete");
  }
});
module.exports = salerouter;
