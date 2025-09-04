//Load Packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

//Create Express APP
const app = express();
app.use(express.json());
app.use(cors());

//database connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
.then(() => console.log("BIT MongoDB Connected"))
.catch(err => console.log("Connection Error:", err));

//model+schema
const Person = mongoose.model(
  "Person",
  new mongoose.Schema({ name: String, age: Number }),
  "students"
);

//Read Route
app.get("/", async (_req, res) => {
  try {
    const people = await Person.find().sort({ name: 1 });
    res.json(people);
  } catch (e) 
  {  // fixed
    res.status(500).json({ error: e.message });
  }
});

//Create Route
app.post("/", async (req, res) => {
  try {
    const people = await Person.create({
      name: req.body.name,
      age: Number(req.body.age),
    });
    res.status(201).json(people);
  } catch (e) {  // fixed
    res.status(500).json({ error: e.message });
  }
});

//Update Route
app.put("/:id", async (req, res) => {
  try {
    const updated = await Person.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: Number(req.body.age),
      },
      { new: true } // it returns the new updated value
    );
    if (!updated)
      return res.status(400).json({ error: "not found" });

    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

//start
