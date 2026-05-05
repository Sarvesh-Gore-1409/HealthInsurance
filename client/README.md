# AI-Powered Clinical Insurance Pre-Authorization System

A comprehensive MERN stack application designed to automate and streamline the clinical insurance pre-authorization process using AI-driven data extraction and role-based management.

## 🚀 Project Overview

This system allows healthcare providers to upload clinical documents (PDFs), automatically extracts relevant patient and case information using an AI service, and manages the submission workflow through a centralized dashboard.

## 🛠️ Technology Stack

- **Frontend:** React.js, Vite, Lucide React (Icons), Axios (API calls), CSS3
- **Backend:** Node.js, Express.js, MongoDB (Mongoose)
- **AI Service:** Python, FastAPI, pdfplumber (Text Extraction)
- **Authentication:** JWT (JSON Web Tokens), Bcrypt.js

## 📁 Project Structure

```text
/
├── server/             # Node.js Express Backend
│   ├── config/         # Database configuration
│   ├── controllers/    # Request handlers
│   ├── models/         # MongoDB Schemas
│   ├── routes/         # API endpoints
│   └── uploads/        # Temporary storage for PDFs
├── src/                # React Frontend (Vite)
│   ├── components/     # Reusable UI components
│   ├── pages/          # Full-page views (Dashboard, Auth, etc.)
│   └── App.jsx         # Main routing
├── ai/                 # Python AI Service
│   └── ai_service.py   # FastAPI extraction logic
└── package.json        # Frontend dependencies
```

## ✅ What's Done

- [x] **Core UI/UX:** Responsive landing page, service descriptions, and contact forms.
- [x] **Authentication:** Fully functional Register and Login pages with JWT support.
- [x] **Dashboard Architecture:** Unified layout for protected routes.
- [x] **Case Management:**
    - [x] PDF Upload functionality with `multer`.
    - [x] Dynamic Submission History view.
    - [x] Case Review forms with AI-extracted data integration.
- [x] **AI Integration:** FastAPI service implemented for PDF text extraction.
- [x] **Backend Infrastructure:** Express server with modular routing and file management.
- [x] **Database Persistence:** MongoDB Atlas connection established via Mongoose.

## ⏳ What's Left / Roadmap

- [ ] **Role-Based Dashboards:** Implement specific UI views for Patients vs. Staff/Doctors.
- [ ] **AI Model Refinement:** Enhance the extraction logic in `ai_service.py` to handle complex medical documents.
- [ ] **PDF Report Generation:** Use `pdfkit` to generate summary reports of authorized cases.
- [ ] **Real-time Notifications:** Implement WebSockets for status updates on insurance approvals.

## 🏃 How to Run the Project

### 1. Start the Backend
```bash
cd server
npm install
npm run dev
```

### 2. Start the AI Service
```bash
cd ai
pip install fastapi uvicorn pdfplumber
uvicorn ai_service:app --reload --port 8000
```

### 3. Start the Frontend
```bash
npm install
npm run dev
```

---
*Developed as part of the MERN Clinical AI Initiative.*
