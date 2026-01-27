# Travel Today – Booking & Search Website 🌍📅

A dynamic web application built with **HTML, CSS, and Vanilla JavaScript**, supported by a **Node.js + Express backend** and **MySQL** for data persistence.

The website allows users to:
- search destinations (map-based data)
- submit contact forms stored in MySQL
- book events using an interactive calendar and time-slot system

This project focuses on strong JavaScript fundamentals and real-world UI logic without using frameworks like React or Vite.

---

## Live Website

🔗 https://purple-herring-149129.hostingersite.com/

---

## Preview

![Calendar Preview](calendar.gif)
![Travel Recommendation Search Preview](search.png)  

---

## Tech Stack

### Frontend
- HTML
- CSS
- Vanilla JavaScript

### Backend
- Node.js
- Express

### Database
- MySQL (Hostinger Database)

---

## Key Features

- 🔍 Destination search with dynamic result rendering
- 📝 Contact form submission stored in MySQL
- 📅 Custom-built calendar (no libraries)
- ⏰ Time-slot selection with availability checks
- 💰 Automatic price calculation based on hours selected
- 🚫 Prevents booking past or fully booked dates
- 📱 Responsive layout and interactive UI

---

## Important File to Review ⭐

👉 **Calendar & booking logic lives here:**

**`booking_reservation.js`**

This file contains the core logic recruiters should review to understand:
- calendar rendering
- booking rules
- availability checks
- pricing calculation

---

## Calendar & Booking Logic (High-Level)

The calendar is built entirely with JavaScript using native `Date` objects and DOM manipulation.

### Core Concepts
- Dates are dynamically rendered per month
- Booked time slots are stored and checked against selections
- Days are visually marked as:
  - past (disabled)
  - fully booked (disabled)
  - partially booked (highlighted)

---

## Calendar Logic – Pseudocode 🧠

SET current year and month from today's date

FOR each month render:
  Calculate:
    - first day of month
    - last date of month
    - previous month overflow days
    - next month overflow days

FOR each date:
  IF date is in the past
    mark as inactive
  ELSE IF all time slots are booked
    mark as inactive
  ELSE IF some slots are booked
    mark as partially booked
  ELSE
    allow selection

ON date click:
  render available time slots for that date

ON time slot click:
  toggle selection
  update selected time list
  calculate total hours
  calculate total price (hours × hourly rate)
  update UI instantly

---

## Form Submission

* Contact form data is submitted to the backend
* Express API receives and validates input
* Data is stored in MySQL
* User receives feedback after submission

---

## Search Functionality

* Users can search destinations (e.g. country or city)
* Results are dynamically rendered without page reload
* Search UI includes clear and reset behavior

---

## Running the Project Locally

### 1) Backend

```bash
npm install
node index.js
```

Server runs on:

```
http://localhost:PORT
```

---

### 2) Frontend

Open `index.html` directly
or use **VS Code Live Server** for best results.

---

## What This Project Demonstrates (For Recruiters)

* Strong JavaScript fundamentals (arrays, Sets, filtering, date logic)
* Real-world UI state management without frameworks
* Custom calendar implementation from scratch
* Frontend ↔ backend communication
* MySQL integration for persistent data
* Clean separation of concerns across files

---

## Future Improvements

* Store bookings dynamically in MySQL
* Add booking confirmation emails
* Enhance mobile UX
* Add admin dashboard for reservations

---

## License

This project is built for learning and portfolio purposes.

---

## 👤 Author

**Ria Choi**
💼 www.linkedin.com/in/ria-choi-76a658309
📧 riiachoii@gmail.com

If you like this project, consider ⭐ starring the repo!


