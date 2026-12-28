package com.eventconnect.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventconnect.dto.BookingRequest;
import com.eventconnect.entity.Booking;
import com.eventconnect.entity.Event;
import com.eventconnect.entity.User;
import com.eventconnect.repository.BookingRepository;
import com.eventconnect.repository.EventRepository;
import com.eventconnect.repository.UserRepository;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public BookingService(BookingRepository bookingRepository,
                          EventRepository eventRepository,
                          UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    // Create a booking for the logged-in user
    @Transactional
    public Booking createBooking(BookingRequest request, String email) {

        // Find the logged-in user
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Find the selected event
        Event event = eventRepository.findById(request.getEventId())
                .orElseThrow(() -> new RuntimeException("Event not found"));

        // Check whether the event is active
        if (!event.isActive()) {
            throw new RuntimeException("This event is not available");
        }

        // Check whether the event date has passed
        if (event.getDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Cannot book a past event");
        }

        // Check available seats
        Long bookedQuantity = bookingRepository.getBookedQuantity(event.getId());

        long availableSeats = event.getCapacity() - bookedQuantity;

        if (request.getQuantity() > availableSeats) {
            throw new RuntimeException("Not enough seats available");
        }

        // Create a new booking
        Booking booking = new Booking();

        booking.setBookingReference(
                "EC-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase()
        );

        booking.setEventId(event.getId());
        booking.setUserId(user.getId());
        booking.setQuantity(request.getQuantity());
        

        // Calculate total ticket price
        booking.setTotalPrice(event.getPrice() * request.getQuantity());

        booking.setStatus("CONFIRMED");
        booking.setBookingDate(LocalDateTime.now());

        return bookingRepository.save(booking);
    }
    
    
 // Get all bookings made by the logged-in user
    public java.util.List<Booking> getMyBookings(String email) {

        // Find user using their email
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Return only this user's bookings
        return bookingRepository.findByUserId(user.getId());
    }
    
 // Cancel a booking made by the logged-in user
    public Booking cancelBooking(Long bookingId, String email) {

        // Find the logged-in user
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Find the booking
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        // Make sure the booking belongs to this user
        if (!booking.getUserId().equals(user.getId())) {
            throw new RuntimeException("You cannot cancel another user's booking");
        }

        // Prevent cancelling an already cancelled booking
        if ("CANCELLED".equals(booking.getStatus())) {
            throw new RuntimeException("Booking is already cancelled");
        }

        // Update booking status
        booking.setStatus("CANCELLED");

        return bookingRepository.save(booking);
    }
 // Get details of a particular booking
    public Booking getBookingById(Long bookingId, String email) {

        // Find the logged-in user
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Find the booking
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        // Check booking ownership
        if (!booking.getUserId().equals(user.getId())) {
            throw new RuntimeException("You cannot view another user's booking");
        }

        return booking;
    }
 // Get all bookings (Admin only)
    public java.util.List<Booking> getAllBookings() {

        // Fetch every booking from the database
        return bookingRepository.findAll();
    }
    
}