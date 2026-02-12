const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
  empId: Number,
  name: String,
  salary: Number,
  pf: Number,
  esi: Number,
  pt: Number,
  tax: Number,
  totalDeduction: Number,
  netSalary: Number,
});

// 🚨 THIS LINE MUST BE EXACT
module.exports = mongoose.model("Employee", EmployeeSchema);
