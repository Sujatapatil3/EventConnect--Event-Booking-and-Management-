
package com.eventconnect.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.eventconnect.entity.Event;

// Handles database operations for Event
@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    // Find all active events
    List<Event> findByActiveTrue();

    // Find events by category
    List<Event> findByCategory(String category);
}
