import React, { useEffect, useState } from "react";
import axios from "axios";
import "./StudentList.css";
import API_BASE_URL from "../config";

interface Student {
  id: number;
  fullName: string;
  email: string;
  dob: string;
  fullAddress: string;
  guardianName: string;
  guardianContact: string;
  occupation: string;
  docType: string;
  shiftType: string;
  admissionDate: string;
  paidAmount: string;
  docNumber: string;
  docSubmitted: string;
}

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/students`)
      .then((res) => {
        setStudents(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading">Loading students...</p>;

  return (
    <div className="list-container">
      <h2 className="list-title">Registered Students</h2>
      {students.length === 0 ? (
        <p className="no-data">No students registered yet.</p>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>DOB</th>
              <th>Guardian</th>
              <th>Contact</th>
              <th>Occupation</th>
              <th>Shift</th>
              <th>Admission Date</th>
              <th>Paid</th>
              <th>Doc Type</th>
              <th>Doc No</th>
              <th>Docs Submitted</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.fullName}</td>
                <td>{student.email}</td>
                <td>{student.dob}</td>
                <td>{student.guardianName}</td>
                <td>{student.guardianContact}</td>
                <td>{student.occupation}</td>
                <td>{student.shiftType}</td>
                <td>{student.admissionDate}</td>
                <td>{student.paidAmount}</td>
                <td>{student.docType}</td>
                <td>{student.docNumber}</td>
                <td>{student.docSubmitted}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentList;
