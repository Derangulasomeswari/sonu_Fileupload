// const EmployeeTable = ({ employees, setEmployees }) => {
//   const handleChange = (index, field, value) => {
//     const updated = [...employees];
//     updated[index][field] = value;
//     setEmployees(updated);
//   };

//   return (
//     <table>
//       <thead>
//         <tr>
//           <th>Name</th>
//           <th>Email</th>
//           <th>Department</th>
//           <th>Salary</th>
//         </tr>
//       </thead>
//       <tbody>
//         {employees.map((e, i) => (
//           <tr key={e.id}>
//             <td>
//               <input
//                 value={e.name}
//                 onChange={(ev) =>
//                   handleChange(i, "name", ev.target.value)
//                 }
//               />
//             </td>
//             <td>
//               <input
//                 value={e.email}
//                 onChange={(ev) =>
//                   handleChange(i, "email", ev.target.value)
//                 }
//               />
//             </td>
//             <td>
//               <input
//                 value={e.department}
//                 onChange={(ev) =>
//                   handleChange(i, "department", ev.target.value)
//                 }
//               />
//             </td>
//             <td>
//               <input
//                 value={e.salary}
//                 onChange={(ev) =>
//                   handleChange(i, "salary", ev.target.value)
//                 }
//               />
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// };

// export default EmployeeTable;

import React, { useEffect, useState } from "react";
import { fetchEmployees, updateEmployee } from "../api/api";

const EmployeeTable = () => {
  const [employees, setEmployees] = useState([]);   // ALWAYS array
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    department: "",
    salary: "",
  });

  // 🔹 Load employees when page loads
  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const res = await fetchEmployees(); // GET /api/employees
      setEmployees(res.data);             // MUST be array
    } catch (err) {
      console.error("Failed to load employees", err);
    }
  };

  // 🔹 Click Edit
  const handleEdit = (emp) => {
    setEditId(emp.id);
    setFormData({ ...emp });
  };

  // 🔹 Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 SAVE BUTTON (THIS IS THE FUNCTION YOU ASKED ABOUT)
  const handleSave = async () => {
    try {
      const res = await updateEmployee(formData); // PUT API

      // ✅ Update only edited row (no reload)
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === res.data.id ? res.data : emp
        )
      );

      setEditId(null);
      alert("Updated successfully");
    } catch (err) {
      console.error("Update failed", err);
      alert("Update failed");
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Employee Data</h3>

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {Array.isArray(employees) &&
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>
                  {editId === emp.id ? (
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  ) : (
                    emp.name
                  )}
                </td>

                <td>
                  {editId === emp.id ? (
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  ) : (
                    emp.email
                  )}
                </td>

                <td>
                  {editId === emp.id ? (
                    <input
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                    />
                  ) : (
                    emp.department
                  )}
                </td>

                <td>
                  {editId === emp.id ? (
                    <input
                      name="salary"
                      value={formData.salary}
                      onChange={handleChange}
                    />
                  ) : (
                    emp.salary
                  )}
                </td>

                <td>
                  {editId === emp.id ? (
                    <button onClick={handleSave}>Save</button>
                  ) : (
                    <button onClick={() => handleEdit(emp)}>Edit</button>
                  )}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
