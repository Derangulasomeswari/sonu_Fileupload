

import React, { useState } from "react";
import { uploadFile, downloadAllPdf } from "../services/api";

export default function FileUpload({ refresh }) {
  const [file, setFile] = useState(null);
  const [type, setType] = useState("CSV");

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;

    const name = f.name.toLowerCase();

    if (type === "CSV" && !name.endsWith(".csv")) {
      alert("Upload CSV file only");
      return;
    }

    if (
      type === "EXCEL" &&
      !(name.endsWith(".xls") || name.endsWith(".xlsx"))
    ) {
      alert("Upload Excel file only");
      return;
    }

    setFile(f);
  };

  
  const upload = async () => {
  if (!file) {
    alert("Choose file first");
    return;
  }

  try {
    const fd = new FormData();
    fd.append("file", file);

    await uploadFile(fd, type);

    alert("Upload success");
    refresh();

  }
  catch (err) {
  const response = err.response?.data;

  // ===== SINGLE EMAIL DUPLICATE =====
  if (typeof response === "string" && response.includes("Email already exists")) {
    const email = response.split(":")[1]?.trim();
    alert(`${email} Email already exists`);
    return;
  }

  // ===== JSON MESSAGE FORMAT =====
  if (response?.message?.includes("Email already exists")) {
    const email = response.message.split(":")[1]?.trim();
    alert(`${email} Email already exists`);
    return;
  }

  // ===== MULTIPLE DUPLICATES (IF BACKEND RETURNS ARRAY) =====
  if (response?.duplicates) {
    alert(
      "These emails already exist:\n\n" +
      response.duplicates.join("\n")
    );
    return;
  }

  // ===== DO NOT SHOW GENERIC ERROR FOR DUPLICATE =====
  alert("Some emails already exist. Please check your file.");
}
  };
  return (
    <div className="upload-section">
      <select
        className="gold-input"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="CSV">CSV</option>
        <option value="EXCEL">Excel</option>
      </select>

      <input type="file" className="gold-input" onChange={handleFile} />

      <button className="gold-btn" onClick={upload}>
        Upload
      </button>

      <button className="gold-btn" onClick={downloadAllPdf}>
        Download All PDF
      </button>
    </div>
  );
}
