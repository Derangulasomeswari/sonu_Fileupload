// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:8080/api",
// });

// // Upload CSV or Excel
// export const uploadFile = (file) => {
//   const formData = new FormData();
//   formData.append("file", file);
//   return api.post("/upload", formData);
// };

// // Fetch employees
// export const fetchEmployees = () => {
//   return api.get("/employees");
// };

// // Save updated employees
// export const saveEmployees = (employees) => {
//   return api.put("/employees", employees);
// };

// // Download PDF
// export const downloadPdf = () => {
//   return api.get("/export/pdf", {
//     responseType: "blob",
//     headers: {
//       Accept: "application/pdf",
//     },
//   });
// };

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

/* upload */
export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append("file", file);
  return api.post("/upload", formData);
};

/* fetch employees */
export const fetchEmployees = () => {
  return api.get("/employees");
};

/* save edited employees */
export const saveEmployees = (employees) => {
  return api.put("/employees", employees);
};
export const updateEmployee = (employee) =>
  api.put("/employees", employee);

/* download pdf */
export const downloadPdf = () => {
  return api.get("/export/pdf", { responseType: "blob" });

};
export const saveEmployee = async (employee) => {
  return axios.put("http://localhost:8080/api/employees", employee);
};
