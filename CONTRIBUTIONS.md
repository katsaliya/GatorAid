# Kataliya Sungkamee — Technical Contributions

**Role:** Backend API — Reviews, Tutors, Messaging, Models, Database  
**Project:** GatorAid — Peer-to-Peer Academic Aid Platform  
**Course:** CSC 648, San Francisco State University

---

## Overview

I built the majority of the backend API layer — the reviews system, the full tutor management API, the messaging system, and the underlying data models. I also set up the initial database schema with seed data, and wired the API routes into the server.

---

## What I Built

### Reviews System

**`application/model/reviewsModel.js`**  
Created the data model handling all reviews DB operations:
- `createReview` — inserts a new review with student ID, tutor ID, rating, and comment
- `getReviewsByTutor` — fetches all reviews for a tutor ordered by timestamp
- `getReviewById` — retrieves a review by ID for ownership checks
- `updateReview` — updates rating and comment for an existing review
- `deleteReview` — removes a review by ID

**`application/controller/reviewsController.js`**  
Full CRUD controller with JWT cookie authentication and ownership enforcement:
- `createReview` — authenticates via token, validates required fields, inserts review, and triggers an automatic tutor rating recalculation
- `getReviewsByTutor` — public endpoint returning all reviews for a given tutor
- `updateReview` — authenticates user, fetches review to verify ownership (`studentId === userId`), updates rating and comment, recalculates tutor rating
- `deleteReview` — authenticates user, verifies ownership before deleting, recalculates tutor rating

All write operations trigger `tutorModel.updateRating()` to keep tutor average ratings current without a separate job.

**`application/route/reviewsRouter.js`**  
Created the reviews router and registered it in `server.js`.

---

### Tutor Management API

**`application/controller/tutorController.js`**  
Complete tutor API covering all lifecycle operations:

- `searchTutors` — extracts `category`, `q`, and `rating` query params and delegates to the model for filtered search results
- `getTutorProfile` — validates tutor ID, returns public profile
- `getOwnProfile` — authenticates via cookie token, returns the tutor's own editable profile
- `updateProfile` — authenticates user, validates required fields (`bio`, `primarySubject`), optionally updates display name, updates tutor profile
- `createProfile` — authenticates user, validates required fields (`bio`, `primarySubject`, `availability`), creates tutor profile with unapproved status, handles duplicate entry errors
- `approveProfile` — authenticates user, checks for `admin` role, approves a tutor application
- `getAllSubjects` — helper endpoint returning all subjects for dropdowns across the frontend

**`application/controller/tutorController.js` — created initial implementation**  
Built from scratch: `created controller/tutorController.js`

---

### Messaging System

**`application/controller/messageController.js`**  
Built the messaging controller with full JWT auth:
- `getRecentMessages` — authenticates user, fetches recent messages with configurable `limit`
- `sendMessage` — authenticates sender, validates `receiverId`, sends message with optional subject and body
- `getConversation` — authenticates user, requires `userId2` param, fetches full conversation thread between two users
- `deleteMessage` — authenticates user, validates `messageId`, deletes message
- Updated controller to use authenticated user from token (replacing hardcoded user IDs)

---

### Data Models

Built the core data models that underpin the platform's API:

- **`bookingModel.js`** — tutoring session booking logic; iterated through multiple versions to finalize endpoint logic and naming
- **`realTimeModel.js`** — real-time tutoring session data layer
- **`authModel.js`** — login authentication model
- **`matchModel.js`** — tutor matching quiz API (pairs students with tutors based on answers)
- **`applicationModel.js`** — Become a Tutor application API
- **`questionsModel.js`** — Ask a Question / Q&A board API

---

### Authentication Layer

**`application/controller/loginController.js`**  
Implemented the base login controller.

**`application/controller/userController.js`**  
Updated user controller to use authenticated user from JWT token rather than hardcoded IDs; resolved merge conflicts when integrating with the auth system.

---

### Database

- Added the full database schema and seed data for the vertical prototype (`648M2db_vp_full.sql`)
- Created `application/database/develop.sql`
- Updated SQL structure to match milestone organization
- Added API JSON support to `server.js` (`express.json()` middleware)

---

## Technical Decisions

- **JWT via cookie on every authenticated endpoint** — all write operations resolve the user from `req.cookies.token` through `userModel.getUserByToken()`, centralizing auth logic without middleware so each controller can handle its own 401 path cleanly
- **Ownership verification before write** — reviews and messages fetch the resource first to confirm the requesting user owns it before modifying or deleting, preventing cross-user data tampering
- **Automatic rating recalculation** — every review create, update, and delete fires `tutorModel.updateRating()` so tutor average ratings are always current without a scheduled job or client-side trigger
- **Graceful partial updates** — `updateProfile` updates the display name only if provided, so partial profile edits don't overwrite fields the user didn't intend to change

---

## Commits

Authored under `katsaliya <kataliyaschool@gmail.com>` on `develop`:
- `Add database schema and seed data for VP, .env.sample, and updated server`
- `Add full database dump`
- `created controller/tutorController.js`
- `reviewscontroller before testing` → `fix reviewsController typos` → `all testing passed`
- `reviewsModel for controller` → `updated reviewcontroller to use reviewModel`
- `update server.js with reviewsRouter api` → `add API json support to server.js`
- `bookingModel.js`, `realTimeModel.js`, `authModel.js`, `matchModel.js`, `applicationModel.js`, `questionsModel.js`
- `updated tutorController to use authenticated user`
- `updated messageController to use authenticated user`
- `updated reviews controller to use authenticated user`
- `userController updated to use proper authenticated user`
- `add getallsubjects endpoint in tutor router`
