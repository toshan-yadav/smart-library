package com.example.smartLib.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class Student {

    // Use contact as Primary Key
    @Id
    private String contact; // 10 digit unique contact number

    // Personal Info
    private String fullName;
    private String email;
    private String dob;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photo;

    // Guardian Info
    private String guardianName;
    private String guardianContact;
    private String fullAddress;

    // Other Details
    private String occupation;
    private String shiftType;
    private String admissionDate;
    private String paidAmount;
    private String docType;
    private String docNumber;
    private String docSubmitted;

    // Status: PENDING / APPROVED / REJECTED
    private String status;
}
