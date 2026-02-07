# Mini Trello App – Fullstack Coding Challenge

A simplified Trello-like board management tool built as part of a coding challenge.
The project focuses on correct business logic, clean structure, and real API integration.

---

TECH STACK

Frontend

- React
- TypeScript
- Vite
- React Router
- Fetch API
- CSS (no UI framework)

Backend

- Node.js
- TypeScript
- Express
- Firebase Firestore
- JWT Authentication

---

AUTHENTICATION FLOW

Authentication uses email-based OTP verification and JWT.

Flow:

1. User submits email
2. Backend generates verification code (OTP)
3. User submits OTP for verification
4. Backend returns JWT if verification succeeds
5. Frontend stores JWT and allows access to protected routes

Note:
OTP codes are logged to the backend console in development mode.
Email delivery via SMTP is not required for this challenge.

---

API OVERVIEW

Auth
POST /auth/signin
POST /auth/verify

Boards
POST /boards
GET /boards
GET /boards/:id
PUT /boards/:id
DELETE /boards/:id

Cards
POST /boards/:boardId/cards
GET /boards/:boardId/cards
PUT /cards/:id
DELETE /cards/:id

Tasks
POST /cards/:cardId/tasks
GET /cards/:cardId/tasks
PUT /tasks/:id
DELETE /tasks/:id

All protected routes require JWT authentication.

---

IMPLEMENTED FEATURES

Backend

- Email-based OTP authentication (development mode)
- JWT generation and verification
- Authentication middleware
- Board CRUD
- Card CRUD
- Task CRUD
- Firestore persistence
- Clean controller / service / model structure

Frontend

- Authentication screens (email + OTP)
- JWT-based protected routing
- Boards list
- Board detail with cards and tasks
- Real API integration (no mock data)

---

NOT IMPLEMENTED (OUT OF SCOPE)

- Real-time updates (WebSocket)
- Drag and drop for cards and tasks
- Email delivery via SMTP
- GitHub OAuth
- User profile management
- Task assignment, priority, deadlines
- UI animations and advanced styling
- Production deployment

---

RUNNING THE PROJECT

Backend
cd backend
npm install
npm run dev

Environment variables:
PORT=4000
JWT_SECRET=your_secret_key
FIREBASE_SERVICE_ACCOUNT_PATH=./firebase-service-account.json

Frontend
cd frontend
npm install
npm run dev

Frontend: http://localhost:5173
Backend: http://localhost:4000

---

COMPLETION STATUS

- Core backend logic: Done
- Authentication flow: Done
- API integration: Done
- Frontend base screens: Done
- Realtime and UI polish: Not implemented

Overall completion: approximately 70%

---

DEVELOPER NOTES

This project prioritizes:

- Correct business logic
- Clean architecture
- Maintainability
- Clear separation of concerns

UI and realtime features were intentionally deprioritized in favor of backend correctness.

---

SUMMARY

- Fully working authentication and authorization
- Complete CRUD flow for boards, cards, and tasks
- Frontend connected to real backend APIs
- Production-ready structure, easy to extend
