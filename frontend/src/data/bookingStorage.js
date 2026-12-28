
import { getEvents, saveEvents } from "./eventStorage";

// Cancel a booking and restore its seats
export function cancelBooking(bookingId) {

  // Get all saved bookings
  const bookings = JSON.parse(
    localStorage.getItem("bookings") || "[]"
  );

  // Find the selected booking
  const selectedBooking = bookings.find(
    (booking) => booking.bookingId === bookingId
  );

  // Stop if booking does not exist or is already cancelled
  if (!selectedBooking || selectedBooking.status === "Cancelled") {
    return false;
  }

  // Restore seats only if they were deducted during booking
  if (selectedBooking.seatsDeducted === true) {

    const events = getEvents();

    // Find the event related to this booking
    const updatedEvents = events.map((event) => {
      if (event.id === selectedBooking.eventId) {
        return {
          ...event,
          seats: Number(event.seats) + Number(selectedBooking.quantity)
        };
      }

      return event;
    });

    // Save restored event seats
    saveEvents(updatedEvents);
  }

  // Change booking status to Cancelled
  const updatedBookings = bookings.map((booking) =>
    booking.bookingId === bookingId
      ? { ...booking, status: "Cancelled" }
      : booking
  );

  // Save updated bookings
  localStorage.setItem(
    "bookings",
    JSON.stringify(updatedBookings)
  );

  return true;
}
