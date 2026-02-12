import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5176/api/employee";

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ empId: "", name: "", salary: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get(API_URL);
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.empId || !form.name || !form.salary) {
      return alert("Fill all fields");
    }

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, { salary: Number(form.salary) });
        setEditId(null);
      } else {
        await axios.post(API_URL, {
          empId: Number(form.empId),
          name: form.name,
          salary: Number(form.salary)
        });
      }
      setForm({ empId: "", name: "", salary: "" });
      fetchEmployees();
    } catch (err) {
      console.error(err);
      alert("Error saving employee: " + err.response?.data?.error || err.message);
    }
  };

  const handleEdit = (emp) => {
    setForm({ empId: emp.empId, name: emp.name, salary: emp.salary });
    setEditId(emp._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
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
      <h2>Module 9 : Statutory Reports & Fillings</h2>

      <div className="form">
        <input name="empId" placeholder="Employee ID" value={form.empId} onChange={handleChange} disabled={editId !== null} />
        <input name="name" placeholder="Employee Name" value={form.name} onChange={handleChange} disabled={editId !== null} />
        <input name="salary" type="number" placeholder="Salary" value={form.salary} onChange={handleChange} />
        <button onClick={handleSubmit}>{editId ? "Update" : "Add"}</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Salary</th><th>PF</th><th>PT</th><th>ESI</th><th>Tax</th><th>Net</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e._id}>
              <td>{e.empId}</td>
              <td>{e.name}</td>
              <td>{e.salary}</td>
              <td>{e.pf?.toFixed(2)}</td>
              <td>{e.pt}</td>
              <td>{e.esi?.toFixed(2)}</td>
              <td>{e.tax?.toFixed(2)}</td>
              <td>{e.net?.toFixed(2)}</td>
              <td>
                <button onClick={() => handleEdit(e)}>Edit</button>
                <button onClick={() => handleDelete(e._id)}>Delete</button>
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
