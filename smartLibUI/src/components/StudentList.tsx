import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./StudentList.module.css";
import API_BASE_URL from "../config";

interface Student {
  contact: string;   // primary key
  fullName: string;
  email: string;
  dob: string;
  photo?: string;
  guardianName: string;
  guardianContact: string;
  fullAddress: string;
  occupation: string;
  shiftType: string;
  admissionDate: string;
  paidAmount: string;
  docType: string;
  docNumber: string;
  docSubmitted: string;
  status: "APPROVED" | "PENDING";
}

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<keyof Student>("fullName");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/students`)
      .then((res) => {
        if (res.status !== 200 || !Array.isArray(res.data)) {
          throw new Error("Failed to fetch students");
        }
        setStudents(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("ERROR OCCURRED: ", err);
        setLoading(false);
      });
  }, []);

  const handleDelete = (contact: string) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      axios.put(`${API_BASE_URL}/students/delete/${contact}`).then(() => {
        setStudents(students.filter((s) => s.contact !== contact));
      });
    }
  };

  const handleApprove = (contact: string) => {
    axios.put(`${API_BASE_URL}/students/approve/${contact}`).then(() => {
      setStudents(
        students.map((s) =>
          s.contact === contact ? { ...s, status: "APPROVED" } : s
        )
      );
    });
  };

  const handleReject = (contact: string) => {
    axios.put(`${API_BASE_URL}/students/reject/${contact}`).then(() => {
      setStudents(students.filter((s) => s.contact !== contact));
    });
  };

  const sortedAndFiltered = (list: Student[]) => {
    return [...list]
      .filter((s) =>
        Object.values(s).some((val) =>
          String(val).toLowerCase().includes(search.toLowerCase())
        )
      )
      .sort((a, b) => {
        const valA = String(a[sortField]).toLowerCase();
        const valB = String(b[sortField]).toLowerCase();
        if (valA < valB) return sortOrder === "asc" ? -1 : 1;
        if (valA > valB) return sortOrder === "asc" ? 1 : -1;
        return 0;
      });
  };

  const renderTable = (list: Student[], isPending = false) => (
    <table className={styles["student-table"]}>
      <thead>
        <tr>
          <th onClick={() => toggleSort("fullName")}>Full Name</th>
          <th onClick={() => toggleSort("email")}>Email</th>
          <th>Contact</th>
          <th>DOB</th>
          <th>Photo</th>
          <th>Guardian</th>
          <th>Guardian Contact</th>
          <th>Full Address</th>
          <th>Occupation</th>
          <th>Shift</th>
          <th>Admission Date</th>
          <th>Paid</th>
          <th>Doc Type</th>
          <th>Doc No</th>
          <th>Docs Submitted</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {list.map((student) => (
          <tr key={student.contact}>
            <td>{student.fullName}</td>
            <td>{student.email}</td>
            <td>{student.contact}</td>
            <td>{student.dob}</td>
            <td>
              {student.photo ? (
                <img
                  src={student.photo}
                  alt="Student"
                  className={styles["student-photo"]}
                />
              ) : (
                "N/A"
              )}
            </td>
            <td>{student.guardianName}</td>
            <td>{student.guardianContact}</td>
            <td>{student.fullAddress}</td>
            <td>{student.occupation}</td>
            <td>{student.shiftType}</td>
            <td>{student.admissionDate}</td>
            <td>{student.paidAmount}</td>
            <td>{student.docType}</td>
            <td>{student.docNumber}</td>
            <td>{student.docSubmitted}</td>
            <td>
              {isPending ? (
                <>
                  <button
                    className={styles["approve-btn"]}
                    onClick={() => handleApprove(student.contact)}
                  >
                    Approve
                  </button>
                  <button
                    className={styles["reject-btn"]}
                    onClick={() => handleReject(student.contact)}
                  >
                    Reject
                  </button>
                </>
              ) : (
                <>
                  <button
                    className={styles["edit-btn"]}
                    onClick={() => alert("This feature is coming soon!")}
                  >
                    Edit
                  </button>
                  <button
                    className={styles["delete-btn"]}
                    onClick={() => handleDelete(student.contact)}
                  >
                    Delete
                  </button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const toggleSort = (field: keyof Student) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  if (loading) return <p className={styles["loading"]}>Loading students...</p>;

  const approvedList = sortedAndFiltered(
    students.filter((s) => s.status === "APPROVED")
  );
  const pendingList = sortedAndFiltered(
    students.filter((s) => s.status === "PENDING")
  );

  return (
    <div className={styles["list-container"]}>
      <h2 className={styles["list-title"]}>Student Management</h2>
      <input
        type="text"
        placeholder="Search students..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles["search-input"]}
      />

      <h3>✅ Registered Students</h3>
      {approvedList.length === 0 ? (
        <p className={styles["no-data"]}>No registered students yet.</p>
      ) : (
        renderTable(approvedList, false)
      )}

      <h3>🕒 Pending Approvals</h3>
      {pendingList.length === 0 ? (
        <p className={styles["no-data"]}>No pending students.</p>
      ) : (
        renderTable(pendingList, true)
      )}
    </div>
  );
};

export default StudentList;
