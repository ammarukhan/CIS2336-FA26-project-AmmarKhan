# UH Sugar Land Student Center — CIS 2336 (Fall 2026)

**Developer:** Ammar Khan — aukhan6@cougarnet.uh.edu  
**Phase:** 3 — Backend implementation, integrated with the Phase 2 frontend  
**Project type:** Academic prototype, not an official UH booking service

## Setup and run

Prerequisites: Node.js 18 or newer, npm, and internet access for the initial dependency install and remotely hosted campus media.

1. Open the existing project folder in VS Code.
2. In the terminal, from the project root:

   ```bash
   cd backend
   npm install
   npm start
   ```

3. Open http://localhost:3000 in your browser. Express serves all six existing frontend pages as well as the booking endpoints. Do not use Live Server or GitHub Pages for the integrated booking system: those are static hosts and cannot run the Express backend.
4. Press Ctrl+C in the terminal to stop the server. Restart with `npm start` to reset all reservations and result records. Use sample information rather than real personal data.

## Project structure

```text
frontend/
  index.html, faq.html, roombooking.html, about.html, contact.html, reference.html
  styles.css, script.js, booking.js, assets/
backend/
  app.js                         # Express setup, parsers, static frontend
  package.json                   # Dependencies and commands
  controllers/bookingController.js # Availability, submission, result rendering
  routes/bookingRoutes.js         # GET and POST routes
  middleware/bookingValidation.js # Form validation and availability middleware
  data/reservations.js            # In-memory JavaScript object and overlap logic
  views/confirmation.html         # Accepted booking view
  views/decline.html              # Rejected booking view
  test/booking.test.js            # Unit/controller tests
  test/http.integration.cjs       # Express HTTP integration test
README.md
.gitignore
```

`npm install` generates `backend/package-lock.json`; commit that file along with the source code. Do not commit `node_modules`.

## Frontend features

The Phase 2 design, responsive CSS, JavaScript-generated navigation, mobile menu, five collapsible FAQs, six pages, developer contact, embedded campus media, and reference page are retained. The five-room booking form validates inputs on the client and requests availability from the backend. All server-side rules are checked again on submission.

## Backend endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` and frontend page paths | Serve the existing website and assets |
| GET | `/api/availability?room=study-b&date=YYYY-MM-DD&time=11:00&duration=60` | Validate selection and return JSON with `available` and `message`; invalid input returns HTTP 400 |
| POST | `/bookings` | Parse URL-encoded form fields, validate them, check availability, save if available, and redirect with HTTP 303 |
| GET | `/booking-result?id=<result-id>` | Display the confirmation or decline HTML page; unknown result IDs return HTTP 404 |

Form field names: `studentName`, `studentEmail`, `room`, `date`, `time`, `duration`, `purpose`. Dates are YYYY-MM-DD; times are HH:MM in Houston time; durations are strings representing minutes. Room keys: `study-a`, `study-b`, `collaboration`, `meeting`, `multipurpose`. Purposes are Individual study, Group project, Club meeting, or Other academic use.

Express middleware parses the request body. Validation middleware checks the selection and student data; availability middleware checks existing bookings for the room and date. The controller saves only accepted bookings. A temporary result ID is returned via redirect so refreshing the result page does not submit another POST. Personal details are not included in the result URL or returned HTML.

## Booking logic and storage

`data/reservations.js` uses a JavaScript object keyed by room, each containing an array of reservations. No database, files or browser storage are used for booking data. Both the reservations and result records exist only in server memory. Page reloads do not clear them; server restarts do.

The inherited demo rules allow bookings from today through 90 days ahead, from 8 AM to 8 PM Houston time, on half-hour boundaries, for 30, 60, 90 or 120 minutes. Overlap occurs when an existing booking starts before the requested end **and** the requested start is before the existing end. Adjacent bookings are permitted; different rooms or dates do not conflict. The server checks availability again on POST even if a prior GET reported it available.

## Testing

From `backend/`:

```bash
npm test
npm run test:http
```

The first command tests validation, conflicts for all five rooms, adjacent slots, and controller confirmation/decline logic. The second requires Express installed and tests actual HTTP requests against a temporary server.

Manual browser test after `npm start`:

1. Choose Group Study Room B for tomorrow, 10 AM, 60 minutes. Check Availability should show unavailable (sample reservation).
2. Change to 11 AM. Check Availability should show available.
3. Enter sample name, email (e.g. test@example.com), and purpose. Submit Demo Request should open Booking Confirmed.
4. Return to Room Booking and submit the exact same room/date/time/duration. Booking Declined should open, even without a prior availability check.
5. Reload the booking page and check that the slot stays unavailable. Try the same time in a different room or try an adjacent slot.
6. Try missing fields and an invalid email. The client shows validation errors; invalid requests sent directly to the server are also rejected.
7. Restart the server and check that the new booking is cleared.

Initial sample reservations (relative to server startup):

| Room | Day | Time |
| --- | --- | --- |
| Quiet Study Room A | Tomorrow | 9:00–9:30 AM |
| Group Study Room B | Tomorrow | 10:00–11:00 AM |
| Collaboration Suite | In 2 days | 1:00–2:00 PM |
| Meeting Room | Tomorrow | 2:00–3:30 PM |
| Multipurpose Room | In 3 days | 4:00–5:00 PM |

## Git and submission

Continue using the same public GitHub repository from Phase 2. Make regular commits as you review, apply and test the backend, integration and documentation changes; push them to your existing remote. Verify that the public repository contains the `backend/` folder, frontend, root README, and generated package lock. Submit only the GitHub repository URL to Canvas, not the ZIP or a GitHub Pages URL.

## AI and sources

The project instructions permit AI assistance only when the prompts are disclosed on the References page. `frontend/reference.html` includes the Phase 2 and Phase 3 prompts and original media/source credits. The student center and booking policies are hypothetical. This is an educational prototype, not a production or official university booking service.
