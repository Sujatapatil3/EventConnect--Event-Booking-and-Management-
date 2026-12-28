
import eventsData from "./eventsData";

// Get events saved in browser storage
export function getEvents() {
  const savedEvents = localStorage.getItem("events");

  // If saved events exist, use them
  if (savedEvents) {
    return JSON.parse(savedEvents);
  }

  // Otherwise, use our six default events
  return eventsData;
}

// Save updated events in browser storage
export function saveEvents(events) {
  localStorage.setItem("events", JSON.stringify(events));
}
