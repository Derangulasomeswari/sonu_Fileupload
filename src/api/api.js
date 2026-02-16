import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api/persons"
});

export const fetchPersons = () => api.get("");

export const updatePerson = (id, data) =>
  api.put(`/${id}`, data);

export const deletePerson = (id) =>
  api.delete(`/${id}`);

export const uploadFile = (formData, type) =>
  api.post(`/upload?type=${type}`, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });

export const downloadPdf = (id) =>
  window.open(`http://localhost:8080/api/persons/download/${id}`);

export const downloadAllPdf = () =>
  window.open(`http://localhost:8080/api/persons/download-all`);

export default api;
