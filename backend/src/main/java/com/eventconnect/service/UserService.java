
package com.eventconnect.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.eventconnect.dto.RegisterRequest;
import com.eventconnect.dto.UserResponse;
import com.eventconnect.entity.User;
import com.eventconnect.repository.UserRepository;

// Contains user registration and management business logic
@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // Constructor injection
    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Register a new user
    public User registerUser(RegisterRequest request) {

        // Check whether email is already registered
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email is already registered");
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());

        // Encode password before saving
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // New users get USER role by default
        user.setRole("USER");

        return userRepository.save(user);
    }

    // Get all users without exposing passwords
    public List<UserResponse> getAllUsers() {

        return userRepository.findAll().stream()
                .map(user -> new UserResponse(
                        user.getId(),
                        user.getName(),
                        user.getEmail(),
                        user.getPhone(),
                        user.getRole()
                ))
                .toList();
    }
}
