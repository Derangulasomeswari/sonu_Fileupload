

// // import React, { useEffect, useState } from "react";
// // import api from "../services/api";

// // export default function PersonTable() {

// //   const [persons, setPersons] = useState([]);
// //   const [editId, setEditId] = useState(null);
// //   const [editData, setEditData] = useState({ name: "", email: "" });

// //   useEffect(() => {
// //     fetchPersons();
// //   }, []);

// //   /* ===== FETCH ===== */
// //   const fetchPersons = async () => {
// //     try {
// //       const res = await api.get("");
// //       setPersons(res.data);
// //     } catch {
// //       alert("Failed to load persons");
// //     }
// //   };

// //   /* ===== START EDIT ===== */
// //   const startEdit = (p) => {
// //     setEditId(p.id);
// //     setEditData({
// //       name: p.name,
// //       email: p.email
// //     });
// //   };

// //   /* ===== SAVE EDIT ===== */
// //   const saveEdit = async (id) => {

// //     if (!editData.email.endsWith("@gmail.com")) {
// //       alert("Email must end with @gmail.com");
// //       return;
// //     }

// //     try {
// //       await api.put(`/${id}`, editData);
// //       alert("Updated successfully");
// //       setEditId(null);
// //       fetchPersons();
// //     } catch {
// //       alert("Update failed");
// //     }
// //   };

// //   // /* ===== DELETE (SOFT DELETE) ===== */
// //   // const deactivate = async (id) => {
// //   //   try {
// //   //     await api.delete(`/${id}`);
// //   //     alert("Person marked INACTIVE");
// //   //     fetchPersons();
// //   //   } catch {
// //   //     alert("Delete failed");
// //   //   }
// //   // };
// //   const deactivate = async (id) => {
// //   try {
// //     await api.delete(`/${id}`);   // correct endpoint
// //     alert("Person set to INACTIVE");
// //     fetchPersons();
// //   } catch (err) {
// //     console.error(err);
// //     alert("Delete failed. Check backend API.");
// //   }
// // };


// //   /* ===== DOWNLOAD PDF ===== */
// //   const downloadPdf = (id) => {
// //     window.open(
// //       `http://localhost:8080/api/persons/download/${id}`
// //     );
// //   };

// //   return (
// //     <div className="table-container">
// //       <table>
// //         <thead>
// //           <tr>
// //             <th>ID</th>
// //             <th>Name</th>
// //             <th>Email</th>
// //             <th>Status</th>
// //             <th>Actions</th>
// //           </tr>
// //         </thead>

// //         <tbody>
// //           {persons.map(p => (
// //             <tr key={p.id}>
// //               <td>{p.id}</td>

// //               {/* NAME */}
// //               <td>
// //                 {editId === p.id ? (
// //                   <input
// //                     className="gold-input"
// //                     value={editData.name}
// //                     onChange={(e) =>
// //                       setEditData({
// //                         ...editData,
// //                         name: e.target.value
// //                       })
// //                     }
// //                   />
// //                 ) : p.name}
// //               </td>

// //               {/* EMAIL */}
// //               <td>
// //                 {editId === p.id ? (
// //                   <input
// //                     className="gold-input"
// //                     value={editData.email}
// //                     onChange={(e) =>
// //                       setEditData({
// //                         ...editData,
// //                         email: e.target.value
// //                       })
// //                     }
// //                   />
// //                 ) : p.email}
// //               </td>

// //               <td>{p.status}</td>

// //               <td className="action-btns">

// //                 {/* EDIT / SAVE */}
// //                 {editId === p.id ? (
// //                   <button
// //                     className="gold-btn"
// //                     onClick={() => saveEdit(p.id)}
// //                   >
// //                     Save
// //                   </button>
// //                 ) : (
// //                   <button
// //                     className="gold-btn"
// //                     onClick={() => startEdit(p)}
// //                   >
// //                     Edit
// //                   </button>
// //                 )}

// //                 {/* DOWNLOAD */}
// //                 <button
// //                   className="gold-btn"
// //                   onClick={() => downloadPdf(p.id)}
// //                 >
// //                   Download
// //                 </button>

// //                 {/* DELETE */}
// //                 <button
// //                   className="gold-btn"
// //                   style={{
// //                     background:
// //                       p.status === "ACTIVE"
// //                         ? "gold"
// //                         : "grey",
// //                     color:
// //                       p.status === "ACTIVE"
// //                         ? "black"
// //                         : "white"
// //                   }}
// //                   disabled={p.status !== "ACTIVE"}
// //                   onClick={() => deactivate(p.id)}
// //                 >
// //                   Delete
// //                 </button>

// //               </td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // }



// import React, { useEffect, useState } from "react";
// import api from "../services/api";

// export default function PersonTable() {

//   const [persons, setPersons] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [editData, setEditData] = useState({ name: "", email: "" });
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     fetchPersons();
//   }, []);

//   /* FETCH PERSONS */
//   const fetchPersons = async () => {
//     try {
//       const res = await api.get("");
//       setPersons(res.data);
//     } catch {
//       alert("Failed to load persons");
//     }
//   };

//   /* EDIT START */
//   const startEdit = (p) => {
//     setEditId(p.id);
//     setEditData({ name: p.name, email: p.email });
//   };

//   /* SAVE EDIT */
//   const saveEdit = async (id) => {

//     if (!editData.email.endsWith("@gmail.com")) {
//       alert("Email must end with @gmail.com");
//       return;
//     }

//     try {
//       await api.put(`/${id}`, editData);
//       alert("Updated successfully");
//       setEditId(null);
//       fetchPersons();
//     } catch {
//       alert("Update failed");
//     }
//   };

//   /* DELETE (SOFT DELETE) */
//   const deactivate = async (id) => {
//     try {
//       await api.delete(`/${id}`);
//       alert("Person set to INACTIVE");
//       fetchPersons();
//     } catch {
//       alert("Delete failed");
//     }
//   };

//   const downloadPdf = (id) => {
//     window.open(`http://localhost:8080/api/persons/download/${id}`);
//   };

//   /* SEARCH FILTER */
//   const filteredPersons = persons.filter(p =>
//     p.name.toLowerCase().includes(search.toLowerCase()) ||
//     p.email.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <>
//       {/* STICKY SEARCH BAR */}
//       <div className="search-bar-container">
//         <input
//           type="text"
//           placeholder="Search person..."
//           className="search-bar"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       <div className="table-container">
//         <table>
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredPersons.map(p => (
//               <tr key={p.id}>
//                 <td>{p.id}</td>

//                 <td>
//                   {editId === p.id ? (
//                     <input
//                       className="gold-input"
//                       value={editData.name}
//                       onChange={(e) =>
//                         setEditData({
//                           ...editData,
//                           name: e.target.value
//                         })
//                       }
//                     />
//                   ) : p.name}
//                 </td>

//                 <td>
//                   {editId === p.id ? (
//                     <input
//                       className="gold-input"
//                       value={editData.email}
//                       onChange={(e) =>
//                         setEditData({
//                           ...editData,
//                           email: e.target.value
//                         })
//                       }
//                     />
//                   ) : p.email}
//                 </td>

//                 <td>{p.status}</td>

//                 <td className="action-btns">

//                   {editId === p.id ? (
//                     <button className="gold-btn" onClick={() => saveEdit(p.id)}>
//                       Save
//                     </button>
//                   ) : (
//                     <button className="gold-btn" onClick={() => startEdit(p)}>
//                       Edit
//                     </button>
//                   )}

//                   <button
//                     className="gold-btn"
//                     onClick={() => downloadPdf(p.id)}
//                   >
//                     Download
//                   </button>

//                   <button
//                     className="gold-btn"
//                     style={{
//                       background: p.status === "ACTIVE" ? "gold" : "grey",
//                       color: p.status === "ACTIVE" ? "black" : "white"
//                     }}
//                     disabled={p.status !== "ACTIVE"}
//                     onClick={() => deactivate(p.id)}
//                   >
//                     Delete
//                   </button>

//                 </td>
//               </tr>

              
//             ))}
            
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// }



import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function PersonTable() {

  const [persons, setPersons] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ name: "", email: "" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPersons();
  }, []);

  /* ===== FETCH PERSONS ===== */
  const fetchPersons = async () => {
    try {
      const res = await api.get("");
      setPersons(res.data);
    } catch {
      alert("Failed to load persons");
    }
  };

  /* ===== SEARCH FILTER ===== */
  const filteredPersons = persons.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.email.toLowerCase().includes(search.toLowerCase())
  );

  /* ===== HIGHLIGHT SEARCH TEXT ===== */
  const highlight = (text) => {
    if (!search) return text;

    const parts = text.split(
      new RegExp(`(${search})`, "gi")
    );

    return parts.map((part, i) =>
      part.toLowerCase() === search.toLowerCase()
        ? (
          <span key={i}
            style={{ color: "yellow", fontWeight: "bold" }}>
            {part}
          </span>
        )
        : part
    );
  };

  /* ===== EDIT START ===== */
  const startEdit = (p) => {
    setEditId(p.id);
    setEditData({ name: p.name, email: p.email });
  };

  /* ===== SAVE EDIT ===== */
  const saveEdit = async (id) => {

    if (!editData.email.endsWith("@gmail.com")) {
      alert("Email should end with @gmail.com");
      return;
    }

    try {
      await api.put(`/${id}`, editData);
      alert("Updated successfully");
      setEditId(null);
      fetchPersons();
    } catch {
      alert("Update failed");
    }
  };

  /* ===== DELETE (SOFT DELETE) ===== */
  const deactivate = async (id) => {
    try {
      await api.delete(`/${id}`);
      alert("Person marked INACTIVE");
      fetchPersons();
    } catch {
      alert("Delete failed");
    }
  };

  /* ===== DOWNLOAD PDF ===== */
  const downloadPdf = (id) => {
    window.open(
      `http://localhost:8080/api/persons/download/${id}`
    );
  };

  return (
    <>
      {/* ===== SEARCH BAR ===== */}
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search persons..."
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ===== TABLE ===== */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredPersons.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>

                {/* NAME */}
                <td>
                  {editId === p.id ? (
                    <input
                      className="gold-input"
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          name: e.target.value
                        })
                      }
                    />
                  ) : highlight(p.name)}
                </td>

                {/* EMAIL */}
                <td>
                  {editId === p.id ? (
                    <input
                      className="gold-input"
                      value={editData.email}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          email: e.target.value
                        })
                      }
                    />
                  ) : highlight(p.email)}
                </td>

                <td>{p.status}</td>

                <td className="action-btns">

                  {editId === p.id ? (
                    <button
                      className="gold-btn"
                      onClick={() => saveEdit(p.id)}>
                      Save
                    </button>
                  ) : (
                    <button
                      className="gold-btn"
                      onClick={() => startEdit(p)}>
                      Edit
                    </button>
                  )}

                  <button
                    className="gold-btn"
                    onClick={() => downloadPdf(p.id)}>
                    Download
                  </button>

                  <button
                    className="gold-btn"
                    disabled={p.status !== "ACTIVE"}
                    style={{
                      background:
                        p.status === "ACTIVE" ? "gold" : "grey",
                      color:
                        p.status === "ACTIVE" ? "black" : "white"
                    }}
                    onClick={() => deactivate(p.id)}>
                    Delete
                  </button>

                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </>
  );
}
