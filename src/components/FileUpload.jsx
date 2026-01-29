// import { useState } from "react";
// import { uploadFile } from "../api/api"; // ✅ FIXED IMPORT

// const FileUpload = () => {
//   const [fileType, setFileType] = useState("");
//   const [file, setFile] = useState(null);
//   const [message, setMessage] = useState("");

//   const handleTypeChange = (e) => {
//     setFileType(e.target.value);
//     setFile(null);
//     setMessage("");
//   };

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//     setMessage("");
//   };

//   const handleUpload = async () => {
//     if (!fileType) {
//       alert("Please select file type");
//       return;
//     }

//     if (!file) {
//       alert("Please choose a file");
//       return;
//     }

//     try {
//       await uploadFile(file); // ✅ FIXED FUNCTION NAME
//       setMessage("✅ File uploaded successfully");
//     } catch (error) {
//       setMessage("❌ Upload failed. Please try again.");
//     }
//   };

//   return (
//     <div className="section">
//       <h3 style={{ textAlign: "center" }}>Upload CSV / Excel</h3>

//       <div className="upload-box">
//         <select value={fileType} onChange={handleTypeChange}>
//           <option value="">-- Select File Type --</option>
//           <option value="csv">CSV</option>
//           <option value="excel">Excel</option>
//         </select>

//         <input
//           type="file"
//           accept={
//             fileType === "csv"
//               ? ".csv"
//               : fileType === "excel"
//               ? ".xls,.xlsx"
//               : ""
//           }
//           disabled={!fileType}
//           onChange={handleFileChange}
//         />

//         <button onClick={handleUpload}>Upload</button>
//       </div>

//       {message && (
//         <p style={{ textAlign: "center", marginTop: "10px" }}>{message}</p>
//       )}
//     </div>
//   );
// };

// export default FileUpload;


import React, { useState } from "react";
import { uploadFile } from "../api/api";

const FileUpload = ({ onUploadSuccess }) => {
  const [fileType, setFileType] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    try {
      await uploadFile(file);
      setMessage("Upload successful");

      // ✅ SAFE CALL (only if function exists)
      if (typeof onUploadSuccess === "function") {
        onUploadSuccess();
      }
    } catch (err) {
      console.error(err);
      setMessage("Upload failed");
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Upload CSV / Excel</h3>

      <select
        value={fileType}
        onChange={(e) => setFileType(e.target.value)}
      >
        <option value="">-- Select File Type --</option>
        <option value="csv">CSV</option>
        <option value="excel">Excel</option>
      </select>

      <br /><br />

      <input
        type="file"
        accept={
          fileType === "csv"
            ? ".csv"
            : fileType === "excel"
            ? ".xls,.xlsx"
            : ""
        }
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <button onClick={handleUpload}>Upload</button>

      {message && <p>{message}</p>}
    </div>
  );
};

export default FileUpload;
