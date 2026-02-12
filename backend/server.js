require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(' MongoDB Connected'))
  .catch(err => console.error(err));

// Schema
const EmployeeSchema = new mongoose.Schema({
  empId: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  salary: { type: Number, required: true },
  pf: Number,
  pt: Number,
  esi: Number,
  tax: Number,
  net: Number
});

const Employee = mongoose.model('Employee', EmployeeSchema);

// Routes
const API = "/api/employee";

// GET all
app.get(API, async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new
app.post(API, async (req, res) => {
  try {
    const { empId, name, salary } = req.body;

    // Validation
    if (!empId || !name || !salary) {
      return res.status(400).json({ error: "All fields required" });
    }

    const numericSalary = Number(salary);
    if (isNaN(numericSalary) || numericSalary <= 0) {
      return res.status(400).json({ error: "Invalid salary" });
    }

    // Calculations
    const pf = numericSalary * 0.12;
    const pt = 200;
    const esi = numericSalary * 0.0075;
    const tax = numericSalary * 0.1;
    const net = numericSalary - (pf + pt + esi + tax);

    const employee = await Employee.create({
      empId: Number(empId),
      name,
      salary: numericSalary,
      pf,
      pt,
      esi,
      tax,
      net
    });

    res.status(201).json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update salary
app.put(`${API}/:id`, async (req, res) => {
  try {
    const { salary } = req.body;
    const numericSalary = Number(salary);
    const pf = numericSalary * 0.12;
    const pt = 200;
    const esi = numericSalary * 0.0075;
    const tax = numericSalary * 0.1;
    const net = numericSalary - (pf + pt + esi + tax);

    const updated = await Employee.findByIdAndUpdate(
      req.params.id,
      { salary: numericSalary, pf, pt, esi, tax, net },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
app.delete(`${API}/:id`, async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start
const PORT = process.env.PORT || 5176;
app.listen(PORT, () => console.log(` Server running at http://localhost:${PORT}`));
