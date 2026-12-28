
package com.eventconnect.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.eventconnect.entity.User;
import com.eventconnect.repository.UserRepository;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;

// Handles the logged-in user's profile
@RestController
@RequestMapping("/api/users")
@SecurityRequirement(name = "BearerAuth")
public class UserProfileController {

    private final UserRepository userRepository;

    public UserProfileController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Get currently logged-in user's profile
    @GetMapping("/profile")
    public ResponseEntity<?> getUserProfile(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        // Do not return the password
        Map<String, Object> profile = Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "phone", user.getPhone(),
                "role", user.getRole()
        );

        return ResponseEntity.ok(profile);
    }
}
