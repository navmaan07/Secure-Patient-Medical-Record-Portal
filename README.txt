SECURE PATIENT MEDICAL RECORD PORTAL

A patient-centric full-stack web application that allows individuals to securely manage and share their medical records across hospitals while maintaining full ownership and privacy of their data.

--------------------------------------------------
FEATURES
--------------------------------------------------
- Encrypted medical record representation (conceptual)
- Patient-controlled consent management
- Chronological medical history timeline
- Emergency access with time-bound activation
- Unified data view across hospitals
- Clean healthcare-style dashboard UI

--------------------------------------------------
TECH STACK
--------------------------------------------------
Frontend:
- React
- Vite
- CSS

Backend:
- Node.js
- Express.js

--------------------------------------------------
PROJECT STRUCTURE
--------------------------------------------------
secure-medical-portal/
|
|-- backend/
|   |-- server.js
|   |-- package.json
|   |-- data/
|       |-- records.js
|
|-- frontend/
    |-- package.json
    |-- vite.config.js
    |-- index.html
    |-- src/
        |-- components/
        |-- styles/
        |-- App.jsx
        |-- main.jsx

--------------------------------------------------
PREREQUISITES
--------------------------------------------------
- Node.js (v16 or higher)
- npm
- Git

Verify installation:
node -v
npm -v
git --version

--------------------------------------------------
HOW TO RUN THE PROJECT
--------------------------------------------------

STEP 1: Clone the repository
git clone https://github.com/YOUR_USERNAME/secure-medical-portal.git
cd secure-medical-portal

STEP 2: Run Backend Server
cd backend
npm install
node server.js

Backend runs at:
http://localhost:5000

Test:
http://localhost:5000/records

STEP 3: Run Frontend Application
Open a new terminal:

cd frontend
npm install
npm run dev

Frontend runs at:
http://localhost:5173

--------------------------------------------------
SECURITY NOTES
--------------------------------------------------
- No raw medical data is stored or exposed
- Encryption is simulated (conceptual)
- Access is strictly consent-based
- Emergency access is time-bound and simulated
- Cryptographic algorithms are not implemented

--------------------------------------------------
ACADEMIC USE
--------------------------------------------------
- University / VTU mini-project
- Full-stack demonstration
- Privacy-aware healthcare system prototype
- Portfolio and interview showcase

--------------------------------------------------
AUTHOR
--------------------------------------------------
Navmaan
Full Stack / Python Developer
