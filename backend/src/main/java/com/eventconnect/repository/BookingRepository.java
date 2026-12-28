
package com.eventconnect.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import com.eventconnect.entity.Booking;

// Handles database operations for Booking
@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    // Find all bookings made by a particular user
    List<Booking> findByUserId(Long userId);

    // Find bookings for a particular event
    List<Booking> findByEventId(Long eventId);

    // Find booking using unique booking reference
    Optional<Booking> findByBookingReference(String bookingReference);
    
 // Calculate tickets already booked for an event
    @Query("SELECT COALESCE(SUM(b.quantity), 0) FROM Booking b WHERE b.eventId = :eventId AND b.status = 'CONFIRMED'")
    Long getBookedQuantity(@Param("eventId") Long eventId);
    
    
}
