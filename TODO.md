# Admin Reservations & Orders Implementation Plan

## Steps to Complete:

1. **[DONE]** Added 'start' and 'dev' scripts to `server/package.json`.
2. **[DONE]** Created `server/.env` with default configurations.
3. **[DONE]** Updated all frontend API calls to `http://127.0.0.1:5000`.
4. **[DONE]** Enhanced CI/CD with E2E (Selenium) and Docker Publishing (GHCR).
5. **[DONE]** Optimized CI/CD Pipeline (Docker Cache, Parallel Jobs, Readiness Checks).
6. **[DONE]** Integrated Security Analysis (CodeQL) and Automated Maintenance (Dependabot).
7. **[DONE]** Integrated Vitest for frontend unit testing (`src/tests/sanity.test.jsx`).
7. **[DONE]** Integrated Selenium for end-to-end testing (`tests/selenium/test.js`).
8. **[PENDING]** Install backend dependencies (`cd server && npm install`).
9. **[PENDING]** Start MongoDB locally (if not running).
10. **[PENDING]** Start backend server (`cd server && npm run dev`).
11. **[PENDING]** Create admin user (`node server/makeAdmin.js`).
12. **[PENDING]** Create auth middleware (`server/middleware/auth.js`).
13. **[PENDING]** Update reservationRoutes.js with auth protection.
14. **[PENDING]** Update orderRoutes.js with auth protection.
15. **[PENDING]** Add frontend route guard for /admin in App.jsx.
16. **[PENDING]** Enhance AdminPanel.jsx with role check and error handling.
17. **[PENDING]** Update Navbar.jsx for admin link (conditional).
18. **[PENDING]** Test: Login as admin, view/manage reservations/orders.

**Status: Backend base setup and Testing infrastructure complete.**
    
    To run tests:
    - Frontend Unit: `npm test`
    - Backend Unit: `cd server && npm test`
    - Selenium E2E: `npm run e2e` (Ensure server is running first!)
