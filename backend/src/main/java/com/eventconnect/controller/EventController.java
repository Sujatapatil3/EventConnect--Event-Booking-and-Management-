
package com.eventconnect.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.eventconnect.dto.EventRequest;
import com.eventconnect.entity.Event;
import com.eventconnect.service.EventService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;

// Handles event-related API requests
@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:5173")
@SecurityRequirement(name = "Bearer Authentication")
public class EventController {

    private final EventService eventService;

    // Constructor injection
    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    // Get all active events
    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {
        return ResponseEntity.ok(eventService.getAllActiveEvents());
    }

    // Get event by ID
    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.getEventById(id));
    }

    // Create event
    @PostMapping
    public ResponseEntity<Event> createEvent(
            @Valid @RequestBody EventRequest request) {

        Event savedEvent = eventService.createEvent(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedEvent);
    }

    // Update event
    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(
            @PathVariable Long id,
            @Valid @RequestBody EventRequest request) {

        return ResponseEntity.ok(
                eventService.updateEvent(id, request)
        );
    }

    // Delete event
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEvent(@PathVariable Long id) {

        eventService.deleteEvent(id);

        return ResponseEntity.ok("Event deleted successfully!");
    }

    // Activate or deactivate event
    @PatchMapping("/{id}/status")
    public ResponseEntity<Event> updateEventStatus(
            @PathVariable Long id,
            @RequestParam boolean active) {

        return ResponseEntity.ok(
                eventService.updateEventStatus(id, active)
        );
    }
 // Get all events for admin, including inactive events
    @GetMapping("/admin/all")
    public ResponseEntity<List<Event>> getAllEventsForAdmin() {
        return ResponseEntity.ok(eventService.getAllEvents());
    }
}
