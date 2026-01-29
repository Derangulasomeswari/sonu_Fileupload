// import { downloadPdf } from "../api/api";

// const PdfDownload = () => {
//   const handleDownload = async () => {
//     const res = await downloadPdf();
//     const url = window.URL.createObjectURL(new Blob([res.data]));
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "employees.pdf";
//     a.click();
//     window.URL.revokeObjectURL(url);
//   };

//   return <button>Download PDF</button>;
// };

// export default PdfDownload;



import React from "react";
import { downloadPdf } from "../api/api";

const PdfDownload = () => {
  const handleDownload = async () => {
    try {
      const response = await downloadPdf();

      const blob = new Blob([response.data], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "employees.pdf";
      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert("PDF download failed");
      console.error(error);
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={handleDownload}>Download PDF</button>
    </div>
  );
};

export default PdfDownload;
