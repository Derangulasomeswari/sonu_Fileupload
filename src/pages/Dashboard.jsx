import React, { useEffect, useState } from "react";
import FileUpload from "../components/FileUpload";
import EmployeeTable from "../components/EmployeeTable";
import PdfDownload from "../components/PdfDownload";
import { fetchEmployees } from "../api/api";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);

  const loadData = async () => {
    const data = await fetchEmployees();
    setEmployees(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <FileUpload onUploadSuccess={loadData} />
      <EmployeeTable data={employees} />
      <PdfDownload />
    </>
  );
};

export default Dashboard;
