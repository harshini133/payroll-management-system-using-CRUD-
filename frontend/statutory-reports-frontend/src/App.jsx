import { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    empId: "",
    name: "",
    salary: ""
  });
  const [editIndex, setEditIndex] = useState(null);

  // calculation logic
  const calculateDeductions = (salary) => {
    const pf = salary * 0.12;
    const pt = 200;
    const esi = salary * 0.0075;
    const tax = salary * 0.1;
    const net = salary - (pf + pt + esi + tax);

    return { pf, pt, esi, tax, net };
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.empId || !form.name || !form.salary) {
      alert("Fill all fields");
      return;
    }

    const salary = Number(form.salary);
    const deductions = calculateDeductions(salary);

    const newEmployee = { ...form, salary, ...deductions };

    if (editIndex !== null) {
      const updated = [...employees];
      updated[editIndex] = newEmployee;
      setEmployees(updated);
      setEditIndex(null);
    } else {
      setEmployees([...employees, newEmployee]);
    }

    setForm({ empId: "", name: "", salary: "" });
  };

  const handleEdit = (index) => {
    setForm(employees[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updated = employees.filter((_, i) => i !== index);
    setEmployees(updated);
  };

  const downloadCSV = () => {
    let csv =
      "EmpID,Name,Salary,PF,PT,ESI,Tax,Net Salary\n";

    employees.forEach((e) => {
      csv += `${e.empId},${e.name},${e.salary},${e.pf},${e.pt},${e.esi},${e.tax},${e.net}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "employees.csv";
    a.click();
  };

  return (
    <div className="container">
      <h2>Statutory Reports</h2>

      <div className="form">
        <input
          name="empId"
          placeholder="Employee ID"
          value={form.empId}
          onChange={handleChange}
        />
        <input
          name="name"
          placeholder="Employee Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="salary"
          placeholder="Salary"
          type="number"
          value={form.salary}
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Salary</th>
            <th>PF</th>
            <th>PT</th>
            <th>ESI</th>
            <th>Tax</th>
            <th>Net</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((e, i) => (
            <tr key={i}>
              <td>{e.empId}</td>
              <td>{e.name}</td>
              <td>{e.salary}</td>
              <td>{e.pf.toFixed(2)}</td>
              <td>{e.pt}</td>
              <td>{e.esi.toFixed(2)}</td>
              <td>{e.tax.toFixed(2)}</td>
              <td>{e.net.toFixed(2)}</td>
              <td>
                <button onClick={() => handleEdit(i)}>Edit</button>
                <button onClick={() => handleDelete(i)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="download" onClick={downloadCSV}>
        Download CSV
      </button>
    </div>
  );
}

export default App;
