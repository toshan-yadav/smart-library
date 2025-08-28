package com.example.smartLib.service;

import com.example.smartLib.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public Map<String, Object> login(String username, String password) {
        Map<String, Object> response = new HashMap<>();

        userRepository.findByUsername(username).ifPresentOrElse(user -> {
            if (user.getPassword().equals(password)) {   // (later replace with password hashing)
                response.put("success", true);
                response.put("role", user.getRole());
            } else {
                response.put("success", false);
                response.put("role", null);
            }
        }, () -> {
            response.put("success", false);
            response.put("role", null);
        });

        return response;
    }
}
