# Mini Trello App – Fullstack Coding Challenge

This project is a simplified Trello-like board management application built as part of a fullstack coding challenge.

The implementation focuses on:

- Clean backend architecture
- Correct authentication and authorization flow
- Stable CRUD operations for boards, cards, and tasks
- Clear separation between frontend and backend responsibilities

Advanced features such as real-time collaboration and drag-and-drop interactions are intentionally left out to prioritize core business logic.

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

Authentication is implemented using an email-based OTP verification flow combined with JWT.

Flow:

1. User submits email to sign in
2. Backend generates a one-time verification code (OTP)
3. User submits OTP for verification
4. Backend returns a JWT on successful verification
5. Frontend stores JWT and allows access to protected routes

Development mode note:

- OTP codes are logged to the backend console for testing purposes
- Email delivery via SMTP is not required for this challenge

---

API OVERVIEW

Auth

- POST /auth/signin
- POST /auth/verify

Boards

- POST /boards
- GET /boards
- GET /boards/:id
- PUT /boards/:id
- DELETE /boards/:id

Cards

- POST /boards/:boardId/cards
- GET /boards/:boardId/cards
- PUT /cards/:id
- DELETE /cards/:id

Tasks

- POST /cards/:cardId/tasks
- GET /cards/:cardId/tasks
- PUT /tasks/:id
- DELETE /tasks/:id

All protected endpoints require a valid JWT token.

---

IMPLEMENTED FEATURES

Backend

- Email + OTP authentication flow
- JWT generation and validation
- Authentication middleware
- Board CRUD operations
- Card CRUD operations
- Task CRUD operations
- Firestore database integration
- Clear controller / service / model separation

Frontend

- Email login screen
- OTP verification screen
- JWT-based protected routing
- Boards list page
- Board detail view with cards and tasks
- Real backend API integration (no mock data)

---

NOT IMPLEMENTED (OUT OF SCOPE FOR CURRENT VERSION)

The following features described in the original task specification are not implemented in this version:

- Real-time updates (WebSocket or realtime listeners)
- Drag-and-drop interactions for cards and tasks
- User profile management and user listing
- GitHub OAuth authentication
- Task assignment, priority, and deadline management
- Advanced UI animations and styling
- Production deployment configuration

---

RUNNING THE PROJECT LOCALLY

Backend
cd api
npm install
npm run dev

Required environment variables:
PORT=4000
JWT_SECRET=your_secret_key
FIREBASE_SERVICE_ACCOUNT_PATH=./firebase-service-account.json

Frontend
cd web
npm install
npm run dev

Frontend runs at:
http://localhost:5173

Backend runs at:
http://localhost:4000

---

PROJECT COMPLETION STATUS

Based on the original task requirements:

- Core backend logic and data model: Completed
- Authentication flow (OTP + JWT): Completed
- Boards / Cards / Tasks CRUD: Completed
- Frontend API integration: Completed
- Realtime collaboration: Not implemented
- Drag & drop interactions: Not implemented
- User management & GitHub OAuth: Not implemented

Overall completion: approximately 55–60% of the full task scope.

---

DESIGN DECISIONS

- API calls are centralized in a dedicated frontend API layer to keep UI components independent of backend implementation.
- OTP verification is logged in development mode to validate authentication flow without introducing email infrastructure.
- Feature-based folder structure is used on the frontend for better maintainability.
- Core business logic and authentication correctness were prioritized over UI polish and advanced interactions.

---

SUMMARY

- Fully functional authentication and authorization
- Stable CRUD operations for boards, cards, and tasks
- Frontend connected to real backend APIs
- Clean and extensible fullstack architecture
- Solid foundation for adding realtime and drag-and-drop features in the future
