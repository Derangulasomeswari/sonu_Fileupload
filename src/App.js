import React from "react";
import FileUpload from "./components/FileUpload";
import PersonTable from "./components/PersonTable";
import "./styles.css";

export default function App() {
  return (
    <div className="app">

      <h1 className="project-title">
        CSV / Excel Secure Document System
      </h1>

      <FileUpload />

      <PersonTable />

    </div>
  );
}
