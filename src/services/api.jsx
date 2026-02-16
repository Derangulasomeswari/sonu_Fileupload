// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:8080/api/persons",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// /* ===== FETCH PERSONS ===== */
// export const fetchPersons = () => api.get("");

// /* ===== UPDATE PERSON ===== */
// export const updatePerson = (id, data) =>
//   api.put(`/${id}`, data);

// /* ===== DELETE PERSON ===== */
// export const deletePerson = (id) =>
//   api.delete(`/${id}`);

// /* ===== UPLOAD FILE ===== */
// export const uploadFile = (formData, type) =>
//   api.post(`/upload?type=${type}`, formData, {
//     headers: { "Content-Type": "multipart/form-data" },
//   });

// /* ===== DOWNLOAD PDF ===== */
// export const downloadPdf = (id) =>
//   window.open(`http://localhost:8080/api/persons/download/${id}`);

// /* ===== DOWNLOAD ALL ===== */
// export const downloadAllPdf = () =>
//   window.open("http://localhost:8080/api/persons/download-all");

// export default api;


import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api/persons", // CORRECT URL
  headers: {
    "Content-Type": "application/json"
  }
});

// export default api;

/* ===== FETCH ALL PERSONS ===== */
export const fetchEmployees = () => {
  return api.get("/persons");   // IMPORTANT: no trailing slash
};

/* ===== UPDATE PERSON ===== */
export const updateEmployee = (id, data) => {
  return api.put(`/persons/${id}`, data);
};

/* ===== DELETE PERSON ===== */
export const deleteEmployee = (id) => {
  return api.delete(`/persons/${id}`);
};

/* ===== DOWNLOAD INDIVIDUAL PDF ===== */
export const downloadPdf = (id) => {
  window.open(`http://localhost:8080/api/persons/download/${id}`);
};

/* ===== DOWNLOAD ALL PDF ===== */
export const downloadAllPdf = () => {
  window.open("http://localhost:8080/api/persons/download-all");
};

/* ===== UPLOAD FILE ===== */
// export const uploadFile = (formData, type) => {
//   return api.post(`/persons/upload?type=${type}`, formData, {
//     headers: { "Content-Type": "multipart/form-data" }
//   });
// };
export const uploadFile = (formData, type) =>
  api.post(`/upload?type=${type}`, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });


export default api;
