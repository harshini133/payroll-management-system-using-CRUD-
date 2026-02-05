const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Employee = require("./models/Employee");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB URI (CORRECT)
const MONGO_URL = "mongodb://127.0.0.1:27017/statutory_reports";

// ✅ MongoDB Connection
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Failed", err));

// ✅ ADD EMPLOYEE
app.post("/api/employee", async (req, res) => {
  try {
    console.log("REQ BODY:", req.body); // Debug log

    const empId = req.body.empId;
    const name = req.body.name;
    const salary = Number(req.body.salary); // 🔥 IMPORTANT

    const pf = salary * 0.12;
    const esi = salary * 0.0075;
    const pt = 200;
    const tax = salary * 0.10;

    const totalDeduction = pf + esi + pt + tax;
    const netSalary = salary - totalDeduction;

    const emp = new Employee({
      empId,
      name,
      salary,
      pf,
      esi,
      pt,
      tax,
      totalDeduction,
      netSalary,
    });

    const savedEmp = await emp.save();
    res.status(201).json(savedEmp);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add employee" });
  }
});

// ✅ GET ALL EMPLOYEES
app.get("/api/employee", async (req, res) => {
  const data = await Employee.find();
  res.json(data);
});

// ✅ UPDATE EMPLOYEE
app.put("/api/employee/:id", async (req, res) => {
  const salary = Number(req.body.salary);

  const pf = salary * 0.12;
  const esi = salary * 0.0075;
  const pt = 200;
  const tax = salary * 0.10;

  const totalDeduction = pf + esi + pt + tax;
  const netSalary = salary - totalDeduction;

  const updated = await Employee.findByIdAndUpdate(
    req.params.id,
    { salary, pf, esi, pt, tax, totalDeduction, netSalary },
    { new: true }
  );

  res.json(updated);
});

// ✅ DELETE EMPLOYEE
app.delete("/api/employee/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

// ✅ SERVER START
const PORT = 5176;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
