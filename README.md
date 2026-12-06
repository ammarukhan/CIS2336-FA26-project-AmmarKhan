# UH Sugar Land Student Center

**Course:** CIS 2336 - Web Application Development (Fall 2026)  
**Developer:** Ammar Khan  
**Email:** aukhan6@cougarnet.uh.edu  
**Phase:** 4 - Final Implementation

## About the Project

This project is a website for a proposed student center at the University of Houston Sugar Land campus. The website allows students to learn about the center, view frequently asked questions, and book study or meeting rooms.

The website was developed using HTML, CSS, JavaScript, Node.js, and Express. This is a class project and not an official UH reservation system.

## How to Run the Website

Make sure Node.js and npm are installed on your computer.

1. Open the project folder in VS Code.
2. Open the terminal and run the following commands:

   ```bash
   cd backend
   npm install
   npm start
   ```

3. Open http://localhost:3000 in your browser.
4. Press Ctrl+C in the terminal to stop the server.

The website should be run through the Express server rather than Live Server or GitHub Pages for the room booking system to work properly.

## Project Structure

```text
frontend/
    assets/
    index.html
    faq.html
    roombooking.html
    about.html
    contact.html
    reference.html
    styles.css
    script.js
    booking.js

backend/
    controllers/
    data/
    middleware/
    routes/
    views/
    test/
    app.js
    package.json
    package-lock.json

README.md
.gitignore
```

The frontend folder contains the website pages, styling, images, and client-side JavaScript. The backend folder contains the Express server, booking logic, validation, and testing files.

## Frontend Features

- Homepage with dynamic navigation
- Five expandable FAQ questions
- Room booking form with five available rooms
- About and Contact pages
- Campus images and embedded video
- Responsive layout for desktop and mobile devices
- References page

## Backend Features

The backend was built using Node.js and Express. It receives room booking requests, validates the submitted information, and checks whether the selected room is available.

If the room is available, the reservation is saved and the user receives a confirmation page. If the room is already booked or the information is invalid, the request is declined.

The main routes are:

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/` | Loads the website |
| GET | `/api/availability` | Checks room availability |
| POST | `/bookings` | Processes booking requests |
| GET | `/booking-result` | Displays the booking result |

Middleware is used to process form data, validate user inputs, and check room availability before a reservation is accepted.

## Room Booking Rules

- Students can choose from five different rooms.
- Rooms can be booked between 8 AM and 8 PM.
- Reservations can be made up to 90 days in advance.
- Booking durations are 30, 60, 90, or 120 minutes.
- Overlapping reservations are not allowed.
- Back-to-back reservations are allowed.

Booking information is stored temporarily in a JavaScript object on the backend. No database is used, and new reservations are cleared when the server restarts.

## Testing

The website was tested locally throughout development. Testing focused on navigation, form validation, room availability, successful bookings, and preventing duplicate reservations.

Automated tests can be run from the backend folder using:

```bash
npm test
npm run test:http
```

To manually test the booking system:

1. Select an available room, date, and time.
2. Complete the booking form and submit it.
3. Make sure the confirmation page appears.
4. Try booking the same room at the same time again.
5. Make sure the second request is declined.
6. Try submitting missing or invalid information.

## Version Control

Git and GitHub were used throughout the project to save changes and track development across the different phases. Both the frontend and backend are included in the same repository.

## References and AI Tool Use

Website sources and AI assistance are documented on the References page. ChatGPT was used to help understand project requirements, assist with coding, troubleshoot errors, and review website functionality. Original AI prompts are required on the References page under the course project instructions.