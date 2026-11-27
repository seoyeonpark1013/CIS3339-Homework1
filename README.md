
# CIS 3339 Homework 1: Vue 3 and MongoDB Migration

## Project Overview

This project is a full-stack Student Management System migrated from HTML and JavaScript to Vue 3. It uses MongoDB instead of JSON files to store students, courses, and enrollments.

## Technologies Used

- Vue 3 Composition API
- Vue Router
- Pinia
- Vite
- Node.js
- Express.js
- MongoDB Community Edition
- Mongoose
- HTML and CSS

## Features

### Student Management

- Add new students
- Search for students by name
- Display all students
- Delete students
- Prevent duplicate student IDs

### Course Management

- Add new courses
- Display all courses
- Delete courses
- Prevent duplicate course IDs

### Enrollment Management

- Enroll existing students in existing courses
- Display students enrolled in a selected course
- Prevent duplicate enrollments
- Automatically remove related enrollments when a student or course is deleted

## User Interface

The application uses a responsive light-blue design with consistent navigation, rounded buttons, readable forms, and reusable Vue components.

## Prerequisites

- Node.js 22.22.2 or later in the 22.x series
- npm
- MongoDB Community Edition
- A modern web browser

## MongoDB Configuration

The backend uses the `.env` file located in the `backend` directory.

```env
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000
```

Start MongoDB Community Edition before running the application.

On Windows, open Services, locate MongoDB Server, and start the service if it is not already running.

The application automatically initializes the required MongoDB collections and indexes. No manual database creation or seeding is required.

## Installation and Production Build

Run the following commands from the project root.

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Install frontend dependencies

```bash
cd ../frontend-vue
npm install
```

### 3. Build the Vue frontend

```bash
npm run build
```

### 4. Start the Express server

```bash
cd ../backend
node server.js
```

### 5. Open the application

http://localhost:3000

Express serves both the Vue production build and the backend API through port 3000.

## Project Structure

```text
cis3339-homework1/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Student.js
│   │   ├── Course.js
│   │   └── Enrollment.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend-vue/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── router/
│   │   ├── stores/
│   │   ├── views/
│   │   ├── App.vue
│   │   └── main.js
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Data Integrity and Error Handling

The application validates required fields, prevents duplicate records, and maintains relationships between students, courses, and enrollments.

The backend returns appropriate HTTP status codes for successful requests, invalid input, missing records, duplicate records, and server errors.

## Author

Seoyeon Park

University of Houston

CIS 3339 - Homework 1
