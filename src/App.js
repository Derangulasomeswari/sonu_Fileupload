// // // import FileUpload from "./components/FileUpload";
// // // import EmployeeTable from "./components/EmployeeTable";
// // // import PdfDownload from "./components/PdfDownload";

// // // function App() {
// // //   return (
// // //     <div style={{ padding: "20px" }}>
// // //       <FileUpload onSuccess={() => window.location.reload()} />
// // //       <PdfDownload />
// // //       <EmployeeTable />
// // //     </div>
// // //   );
// // // }

// // // export default App;


// // import FileUpload from "./components/FileUpload";
// // import EmployeeTable from "./components/EmployeeTable";
// // import PdfDownload from "./components/PdfDownload";

// // function App() {
// //   return (
// //     <div className="app-container">
// //       <h2>CSV / Excel → Database → PDF</h2>

// //       <div className="section">
// //         <FileUpload onSuccess={() => window.location.reload()} />
// //       </div>

// //       <div className="section">
// //         <PdfDownload />
// //       </div>

// //       <div className="section">
// //         <EmployeeTable />
// //       </div>
// //     </div>
// //   );
// // }

// // export default App;



// import FileUpload from "./components/FileUpload";
// import EmployeeTable from "./components/EmployeeTable";
// import PdfDownload from "./components/PdfDownload";
// import EmployeePage from "./pages/EmployeePage";
// import "./App.css";

// function App() {
//   return (
//     <div className="page">
//       <div className="card">
//         <h1 className="title">CSV / Excel → Database → PDF</h1>

//         <FileUpload />

//         <div className="download">
//           <PdfDownload />
//         </div>

//         <EmployeeTable />
//       </div>
//     </div>
//   );
// }

// export default App;
import EmployeePage from "./pages/EmployeePage";
import "./App.css";

function App() {
  return <EmployeePage />;
}

export default App;
