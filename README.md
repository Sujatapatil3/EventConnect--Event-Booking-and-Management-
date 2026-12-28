# EventConnect – Event Booking and Management System

EventConnect is a full-stack web application that allows users to explore events, book tickets, and manage their bookings. It also provides an admin dashboard to manage events, bookings, users, and customer inquiries.

## Features

### User
- User registration and login
- Secure authentication using JWT
- Browse and explore events
- View event details and available seats
- Book event tickets
- View booking history
- Cancel bookings
- Submit inquiries

### Admin
- Admin dashboard with statistics
- Add, update, and delete events
- Manage bookings
- Manage users
- View and manage customer inquiries

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router
- Lucide React

**Backend**
- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- Maven

**Database and Tools**
- MySQL
- Postman
- Swagger / OpenAPI
- Git and GitHub

## Project Structure

```text
EventConnect/
├── backend/
│   └── Spring Boot application
├── frontend/
│   └── React application
├── .gitignore
└── README.md
```

## Database Setup

1. Install and start MySQL.
2. Create a database named `eventconnect_db`.
3. Configure your database username and password in the backend environment variables or application configuration.
4. Run the Spring Boot backend. JPA is configured to manage the database tables.

## How to Run the Project

### 1. Backend

Open the backend folder in your IDE and run the Spring Boot application.

Backend runs at:

`http://localhost:8080`

### 2. Frontend

Open a terminal in the frontend folder and run:

```bash
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Documentation

Swagger UI:

`http://localhost:8080/swagger-ui/index.html`

## GitHub Repository

[EventConnect – Event Booking and Management](https://github.com/Sujatapatil3/EventConnect--Event-Booking-and-Management-)

---

**Developed as a Full Stack Java Project**

Technologies: React.js | Java | Spring Boot | MySQL
