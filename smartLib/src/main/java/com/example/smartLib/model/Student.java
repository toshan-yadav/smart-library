package com.example.smartLib.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;
    private String email;
    private String dob;
    private String fullAddress;
    private String guardianName;     
    private String guardianContact;  
    private String occupation;       
    private String docType;
    private String shiftType;        
    private String admissionDate;    
    private String paidAmount;       
    private String docSubmitted;     
    private String docNumber;
}
