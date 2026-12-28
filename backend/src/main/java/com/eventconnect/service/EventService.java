
package com.eventconnect.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.eventconnect.dto.EventRequest;
import com.eventconnect.entity.Event;
import com.eventconnect.repository.EventRepository;
import com.eventconnect.repository.BookingRepository;

// Contains event management business logic
@Service
public class EventService {

    private final EventRepository eventRepository;
    private final BookingRepository bookingRepository;

    // Constructor injection
    public EventService(EventRepository eventRepository,
                        BookingRepository bookingRepository) {
        this.eventRepository = eventRepository;
        this.bookingRepository = bookingRepository;
    }

    // Calculate the remaining seats for an event
    private Event setAvailableSeats(Event event) {

        Long bookedQuantity =
                bookingRepository.getBookedQuantity(event.getId());

        long bookedSeats = bookedQuantity == null ? 0L : bookedQuantity;

        int availableSeats = event.getCapacity() - (int) bookedSeats;

        event.setAvailableSeats(Math.max(0, availableSeats));

        return event;
    }

    // Get all active events with available seats
    public List<Event> getAllActiveEvents() {
        return eventRepository.findByActiveTrue()
                .stream()
                .map(this::setAvailableSeats)
                .toList();
    }

    // Get event using ID with available seats
    public Event getEventById(Long id) {

        Event event = eventRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Event not found"));

        return setAvailableSeats(event);
    }

    // Create new event
    public Event createEvent(EventRequest request) {

        Event event = new Event();

        event.setName(request.getName());
        event.setCategory(request.getCategory());
        event.setDate(request.getDate());
        event.setTime(request.getTime());
        event.setLocation(request.getLocation());
        event.setDescription(request.getDescription());
        event.setPrice(request.getPrice());
        event.setCapacity(request.getCapacity());

        // Save event image URL
        event.setImage(request.getImage());

        event.setActive(true);

        return setAvailableSeats(eventRepository.save(event));
    }

    // Update existing event
    public Event updateEvent(Long id, EventRequest request) {

        Event event = getEventById(id);

        event.setName(request.getName());
        event.setCategory(request.getCategory());
        event.setDate(request.getDate());
        event.setTime(request.getTime());
        event.setLocation(request.getLocation());
        event.setDescription(request.getDescription());
        event.setPrice(request.getPrice());
        event.setCapacity(request.getCapacity());

        // Update event image URL
        event.setImage(request.getImage());

        return setAvailableSeats(eventRepository.save(event));
    }

    // Delete event
    public void deleteEvent(Long id) {

        Event event = getEventById(id);

        eventRepository.delete(event);
    }

    // Deactivate or activate event
    public Event updateEventStatus(Long id, boolean active) {

        Event event = getEventById(id);

        event.setActive(active);

        return setAvailableSeats(eventRepository.save(event));
    }

    // Get all events, including inactive events, for admin
    public List<Event> getAllEvents() {

        return eventRepository.findAll()
                .stream()
                .map(this::setAvailableSeats)
                .toList();
    }
}
