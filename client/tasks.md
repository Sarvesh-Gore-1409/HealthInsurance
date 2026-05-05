# Ralph Loop Tasks

## Phase 9: Finalize Backend API Routes
- [x] **Step 1:** Create `GET /api/cases` route in `caseRoutes.js` to fetch all cases (for the Submission History page).
- [x] **Step 2:** Create `GET /api/case/:id` route in `caseRoutes.js` to fetch a single case (for the Review Forms page).

## Phase 10: Frontend API Integration
- [x] **Step 3:** Update `src/pages/UploadCase.jsx` to use the `uploadFile` API when a user uploads a PDF.
- [x] **Step 4:** Update `src/pages/ReviewForms.jsx` to fetch the AI-extracted case data, allow user edits, and call the `PUT` and `POST /submit` APIs.
- [x] **Step 5:** Update `src/pages/SubmissionHistory.jsx` to fetch and display all cases dynamically from the database.
