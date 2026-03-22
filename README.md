# Person Management System - SENG 384 Homework

This project is a full-stack web application designed for managing person records. It is built using React, Node.js (Express), and PostgreSQL, and it is fully containerized with Docker.

## Student Information
- **Name:** Mehmet Can Ergüden
- **Student ID:** 202328022
- **Deadline:** 22.03.2026

## Project Features
- **Registration Form:** Users can add a person with their full name and unique email.
- **People List:** View all registered people in a table.
- **CRUD Operations:** Create, Read, Update, and Delete actions are supported.
- **Dockerized:** Runs the entire stack (Frontend, Backend, Database) with a single command.

## Tech Stack
- **Frontend:** React + Tailwind CSS
- **Backend:** Node.js (Express)
- **Database:** PostgreSQL
- **Orchestration:** Docker Compose

## Prerequisites
- Docker Desktop installed and running.

## How to Run
1. Navigate to the project folder.
2. Run the following command:
   ```bash
   docker compose up --build
   ```
3. Open your browser and go to: [http://localhost:3000](http://localhost:3000)
4. The Backend API is accessible at: [http://localhost:5001/api/people](http://localhost:5001/api/people)

## API Documentation
The API base path is `/api/people`.

| Method | Endpoint | Description | Status Code |
| :--- | :--- | :--- | :--- |
| GET | `/` | List all records | 200 |
| POST | `/` | Add a new record | 201 |
| PUT | `/:id` | Update a record | 200 |
| DELETE | `/:id` | Delete a record | 200 |

## Screenshots

### 1. Registration Page
Below is the main form to register new people.
![Registration Page](registration.png)

### 2. People List Table
The list of all registered people with action buttons.
![People List](list.png)

### 3. Edit Interaction
The modal pop-up used for updating existing records.
![Edit Modal](edit.png)

### 4. Docker Terminal Output
Successful build and startup logs in the terminal.
![Docker Terminal](docker.png)
