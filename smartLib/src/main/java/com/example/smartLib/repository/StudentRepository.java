package com.example.smartLib.repository;

import com.example.smartLib.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, String> {
    List<Student> findByStatus(String status);
}
