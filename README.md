# GatorAid

Peer-to-peer academic aid platform for SFSU students — connecting students with tutors, study groups, and campus resources in one place.

> **CSC 648 — Software Engineering · San Francisco State University**

---

## What It Does

GatorAid lets SFSU students find and book peer tutors, join study groups, ask questions on a Q&A board, and access curated academic resources. Tutors can apply to join the platform, manage their profiles, and receive reviews and ratings from students they've helped.

---

## Architecture

```
┌────────────────────────────────────────────────────┐
│         Frontend (Handlebars + Tailwind CSS)       │
│  Search · Tutor profiles · Booking · Messaging     │
│  Dashboard · Match quiz · Q&A board · Resources    │
└───────────────────────┬────────────────────────────┘
                        │ HTTP
┌───────────────────────▼────────────────────────────┐
│              Backend (Express + Node.js)           │
│  Auth · Tutors · Reviews · Messages · Bookings     │
│  Real-time tutoring · Subjects · Users             │
└───────────────────────┬────────────────────────────┘
                        │
┌───────────────────────▼────────────────────────────┐
│                    MySQL                           │
│  users · tutors · reviews · messages · bookings    │
│  sessions · subjects · study_groups                │
└────────────────────────────────────────────────────┘
```

---

## Features

- **Tutor search** — filter by subject, keyword, and rating
- **Tutor profiles** — view public profiles; tutors manage their own
- **Tutor applications** — apply to become a tutor; admin approval flow
- **Reviews & ratings** — students leave reviews; ratings auto-recalculate
- **Messaging** — send and read conversations between students and tutors
- **Booking** — schedule tutoring sessions
- **Real-time tutoring** — live session support
- **Match quiz** — get matched with the right tutor
- **Q&A board** — post and browse academic questions
- **Resources** — curated PDFs (resume guides, study tips, career prep)
- **Auth** — JWT cookie-based login and signup with bcrypt password hashing

---

## Running Locally

```bash
cd application
npm install
cp .env.sample .env
# Fill in MySQL credentials and JWT secret

node server.js
```

Open `http://localhost:3000`.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | Handlebars (HBS), Tailwind CSS |
| Backend | Node.js, Express 5 |
| Auth | JWT (cookie-based), bcrypt |
| Database | MySQL, mysql2 |

---

## Team

| Name | Role |
|---|---|
| Kataliya Sungkamee | Backend API — reviews, tutors, messaging, models, database |
| Alex Tamayo | Error handling, message router |
| Alex Ng (nim-ka) | JWT auth, routers, subject model, approval endpoint |
| Siya Jariwala | Bug fixes, unauthenticated reviews endpoints |
