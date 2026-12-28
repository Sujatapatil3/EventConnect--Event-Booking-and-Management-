
package com.eventconnect.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.eventconnect.dto.RegisterRequest;
import com.eventconnect.entity.User;
import com.eventconnect.service.UserService;

// Handles user-related API requests
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;

    // Constructor injection
    public UserController(UserService userService) {
        this.userService = userService;
    }

    // User registration API
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(
            @Valid @RequestBody RegisterRequest request) {

        User savedUser = userService.registerUser(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("User registered successfully! User ID: " + savedUser.getId());
    }
    
 // Admin API: View all registered users
    @GetMapping("/admin/all")
    public ResponseEntity<java.util.List<com.eventconnect.dto.UserResponse>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
    
}
