
package com.eventconnect.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

// Marks this class as a REST API controller
@RestController
public class HealthController {

    // Checks whether the backend is running
    @GetMapping("/api/health")
    public String healthCheck() {
        return "EventConnect Backend is running!";
    }
}
