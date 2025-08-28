package com.example.smartLib.controller;

import com.example.smartLib.model.Student;
import com.example.smartLib.repository.StudentRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository studentRepository;

    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Create Student
    @PostMapping("/create")
    public Student createStudent(@RequestBody Student student) {
        if (studentRepository.existsById(student.getContact())) {
            throw new RuntimeException("Student with this contact already exists");
        }
        student.setStatus("PENDING"); // default new entry is pending
        return studentRepository.save(student);
    }

    // Get All Students
    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get Student by Contact
    @GetMapping("/{contact}")
    public Student getStudentByContact(@PathVariable String contact) {
        return studentRepository.findById(contact)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }

    // Update Student
    @PutMapping("/update/{contact}")
    public Student updateStudent(@PathVariable String contact, @RequestBody Student updatedStudent) {
        Student existing = studentRepository.findById(contact)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        existing.setFullName(updatedStudent.getFullName());
        existing.setEmail(updatedStudent.getEmail());
        existing.setDob(updatedStudent.getDob());
        existing.setPhoto(updatedStudent.getPhoto());
        existing.setGuardianName(updatedStudent.getGuardianName());
        existing.setGuardianContact(updatedStudent.getGuardianContact());
        existing.setFullAddress(updatedStudent.getFullAddress());
        existing.setOccupation(updatedStudent.getOccupation());
        existing.setShiftType(updatedStudent.getShiftType());
        existing.setAdmissionDate(updatedStudent.getAdmissionDate());
        existing.setPaidAmount(updatedStudent.getPaidAmount());
        existing.setDocType(updatedStudent.getDocType());
        existing.setDocNumber(updatedStudent.getDocNumber());
        existing.setDocSubmitted(updatedStudent.getDocSubmitted());
        // don't override status unless explicitly given
        if (updatedStudent.getStatus() != null) {
            existing.setStatus(updatedStudent.getStatus());
        }

        return studentRepository.save(existing);
    }

    // Delete Student
    @PutMapping("/delete/{contact}")
    public Student softDeleteStudent(@PathVariable String contact) {
        Student student = studentRepository.findById(contact)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        student.setStatus("DELETED");
        return studentRepository.save(student);
    }

    // Approve Student
    @PutMapping("/approve/{contact}")
    public Student approveStudent(@PathVariable String contact) {
        Student student = studentRepository.findById(contact)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        student.setStatus("APPROVED");
        return studentRepository.save(student);
    }

    // Reject Student
    @PutMapping("/reject/{contact}")
    public Student rejectStudent(@PathVariable String contact) {
        Student student = studentRepository.findById(contact)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        student.setStatus("REJECTED");
        return studentRepository.save(student);
    }

    // Get Pending Students
    @GetMapping("/pending")
    public List<Student> getPendingStudents() {
        return studentRepository.findByStatus("PENDING");
    }

    // Get Approved Students
    @GetMapping("/approved")
    public List<Student> getApprovedStudents() {
        return studentRepository.findByStatus("APPROVED");
    }

    // Get Rejected Students
    @GetMapping("/rejected")
    public List<Student> getRejectedStudents() {
        return studentRepository.findByStatus("REJECTED");
    }
}
