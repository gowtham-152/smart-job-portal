# Smart Job Portal System

A modern, full-stack Job Portal application built with Spring Boot and React. This platform connects Recruiters with Candidates, allowing recruiters to post jobs and manage applicants, while candidates can search for jobs, apply with detailed profiles, and track their application status.

## 🚀 Tech Stack

### Frontend
- **React.js** (Vite)
- **Tailwind CSS** (v3) - For modern, responsive styling
- **React Router DOM** - For routing
- **Axios** - For API communication
- **Formik & Yup** - For form handling and validation
- **Lucide React** - For beautiful iconography

### Backend
- **Spring Boot 3** (Java 17)
- **Spring Security & JWT** - For robust stateless authentication
- **Spring Data JPA** - For ORM and database interactions
- **MySQL** - Relational Database
- **Swagger / OpenAPI** - For API documentation

---

## ✨ Features

### For Candidates
- **User Registration & Login**: Secure JWT-based authentication.
- **Job Search**: Browse and search active job listings by title or company.
- **Advanced Application Flow**: Apply to jobs by providing academic details (10th, 12th, UG marks), technical skills, work experience, and uploading a PDF/DOC resume.
- **Dashboard**: Track the real-time status of submitted applications (Pending, In Progress, Shortlisted, Rejected).

### For Recruiters
- **User Registration & Login**: Secure access as a recruiter.
- **Post a Job**: Create new job listings with descriptions and requirements.
- **Applicant Tracking System (ATS)**: View a dedicated dashboard of candidates who applied to specific jobs.
- **Candidate Analysis**: Review candidate marks, skills, experience, and download their attached resumes.
- **Decision Making**: Instantly update candidate statuses (Shortlist, In Progress, Reject).

---

## 📂 Project Structure

The repository is divided into two main folders:

- `/backend`: The Spring Boot Java application.
- `/frontend`: The Vite React application.

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- Java JDK 17+
- Maven
- MySQL Server

### 1. Database Setup
Ensure you have a local MySQL server running. The backend is configured to automatically create the database if it doesn't exist.
- **Default Username**: `root`
- **Default Password**: `your_password` (Update this in `backend/src/main/resources/application.yml` if your credentials differ)

### 2. Backend Setup
Navigate to the backend directory and run the Spring Boot application:
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
*The backend will start on `http://localhost:8080`. You can access the Swagger UI documentation at `http://localhost:8080/swagger-ui.html`.*

### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, install dependencies, and start the development server:
```bash
cd frontend
npm install
npm run dev
```
*The frontend will be accessible at `http://localhost:5173`.*

---

## 🔐 Security & Roles

The system strictly enforces Role-Based Access Control (RBAC):
- **ROLE_CANDIDATE**: Cannot post jobs or view other candidates' data.
- **ROLE_RECRUITER**: Cannot apply for jobs; can only view applications for jobs they specifically posted.

Authentication is handled via JSON Web Tokens (JWT) passed in the `Authorization: Bearer <token>` header.
