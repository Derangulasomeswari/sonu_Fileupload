import FileUpload from "../components/FileUpload";
import EmployeeTable from "../components/EmployeeTable";
import PdfDownload from "../components/PdfDownload";
import "../styles/employee.css";

const EmployeePage = () => {
  return (
    <div className="page-wrapper">
      <div className="card">

        <h1>Employee Management</h1>

        {/* 🔼 Upload section */}
        <FileUpload />

        {/* 🔼 DOWNLOAD BUTTON AT TOP */}
        <div className="top-actions">
          <PdfDownload />
        </div>

        {/* 🔽 Employee details table */}
        <EmployeeTable />

      </div>
    </div>
  );
};

export default EmployeePage;
