package com.eventconnect.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.eventconnect.dto.BookingRequest;
import com.eventconnect.entity.Booking;
import com.eventconnect.service.BookingService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;

@SecurityRequirement(name = "BearerAuth")
@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    // Create a booking for the logged-in user
    @PostMapping
    public ResponseEntity<Booking> createBooking(
            @Valid @RequestBody BookingRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        Booking booking = bookingService.createBooking(request, email);

        return ResponseEntity.status(HttpStatus.CREATED).body(booking);       
    }
    
 // Get bookings of the logged-in user
    @GetMapping("/my")
    public ResponseEntity<java.util.List<Booking>> getMyBookings(
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(bookingService.getMyBookings(email));
    }
 // Cancel a booking
    @PatchMapping("/{bookingId}/cancel")
    public ResponseEntity<Booking> cancelBooking(
            @PathVariable Long bookingId,
            Authentication authentication) {

        String email = authentication.getName();

        Booking booking = bookingService.cancelBooking(bookingId, email);

        return ResponseEntity.ok(booking);
    }
 // Get details of one booking
    @GetMapping("/{bookingId}")
    public ResponseEntity<Booking> getBookingById(
            @PathVariable Long bookingId,
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                bookingService.getBookingById(bookingId, email)
        );
    }
 // Admin API: View all users' bookings
    @GetMapping("/admin/all")
    public ResponseEntity<java.util.List<Booking>> getAllBookings() {

        return ResponseEntity.ok(bookingService.getAllBookings());
    }
}