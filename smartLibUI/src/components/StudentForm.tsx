import React, { useState } from "react";
import axios from "axios";
import "./StudentForm.css";
import API_BASE_URL from "../config";

const StudentForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    dob: "",
    fullAddress: "",
    guardianName: "",
    guardianContact: "",
    occupation: "",
    docType: "Aadhaar", 
    shiftType: "1", 
    admissionDate: "",
    paidAmount: "",
    docNumber: "",
    docSubmitted: "YES"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${API_BASE_URL}/students/create`,
        formData
      );
      setMessage(`Student Registered: ${response.data.fullName}`);
      setFormData({
        fullName: "",
        email: "",
        dob: "",
        fullAddress: "",
        guardianName: "",
        guardianContact: "",
        occupation: "",
        docType: "Aadhaar",
        shiftType: "1",
        admissionDate: "",
        paidAmount: "",
        docNumber: "",
        docSubmitted: "YES"
      });
    } catch (error) {
      console.error(error);
      setMessage("Error registering student!");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Register Student</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <div>
          <label>Full Name</label>
          <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
        </div>
        <div>
          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </div>
        <div>
          <label>Date of Birth</label>
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
        </div>
        <div>
          <label>Guardian Name</label>
          <input type="text" name="guardianName" value={formData.guardianName} onChange={handleChange} />
        </div>
        <div>
          <label>Guardian Contact</label>
          <input type="text" name="guardianContact" value={formData.guardianContact} onChange={handleChange} />
        </div>
        <div className="full-width">
          <label>Full Address</label>
          <input type="text" name="fullAddress" value={formData.fullAddress} onChange={handleChange} />
        </div>
        <div>
          <label>Occupation</label>
          <input type="text" name="occupation" value={formData.occupation} onChange={handleChange} />
        </div>
        <div>
          <label>Document Type</label>
          <select name="docType" value={formData.docType} onChange={handleChange}>
            <option value="Aadhaar">Aadhaar</option>
            <option value="PAN">PAN</option>
            <option value="VOTER_ID">Voter Id</option>
          </select>
        </div>
        <div>
          <label>Shift Type</label>
          <select name="shiftType" value={formData.shiftType} onChange={handleChange}>
            <option value="1">Shift 1</option>
            <option value="2">Shift 2</option>
            <option value="3">Both</option>
          </select>
        </div>
        <div>
          <label>Admission Date</label>
          <input type="date" name="admissionDate" value={formData.admissionDate} onChange={handleChange} />
        </div>
        <div>
          <label>Paid Amount</label>
          <input type="text" name="paidAmount" value={formData.paidAmount} onChange={handleChange} />
        </div>
        <div className="full-width">
          <label>Document Number</label>
          <input type="text" name="docNumber" value={formData.docNumber} onChange={handleChange} />
        </div>
        <div>
          <label>Documents Submitted</label>
          <select name="docSubmitted" value={formData.docSubmitted} onChange={handleChange}>
            <option value="YES">Yes</option>
            <option value="NO">No</option>
          </select>
        </div>
        <button type="submit" className="submit-btn">Register</button>
      </form>
      {message && <p className="success-message">{message}</p>}
    </div>
  );
};

export default StudentForm;
