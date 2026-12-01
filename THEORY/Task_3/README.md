# Task 3 – Student Management REST API with FastAPI & Pydantic

## Objective

Build a REST API for managing student records using **FastAPI** and **Pydantic**. The API demonstrates CRUD operations, query-parameter filtering, request/response validation, and HTTP error handling.

## Technologies Used

- **Python** – programming language
- **FastAPI** – framework for building REST APIs
- **Pydantic** – request and response data validation
- **Uvicorn** – ASGI server used to run the application

## Features Implemented

- **GET /students** – retrieve all students
- **GET /students?branch=CSE** – filter students by branch
- **GET /students/{student_id}** – retrieve a student by ID
- **POST /students** – add a new student
- **PUT /students/{student_id}** – update an existing student
- **DELETE /students/{student_id}** – delete a student
- Return **404 Not Found** using `HTTPException` when a requested student does not exist.
- Validate student data using Pydantic models.

## Project Files

- `main.py` – FastAPI application, Pydantic models, sample student data, and API endpoints.
- `README.md` – project description and instructions.

## How to Run

1. Open a terminal in the `THEORY/Task_3` directory.
2. Install the required packages:

   ```bash
   python -m pip install fastapi uvicorn
   ```

3. Start the API:

   ```bash
   python main.py
   ```

   Alternatively, run it with Uvicorn:

   ```bash
   uvicorn main:app --reload --host 127.0.0.1 --port 5000
   ```

4. Open the interactive API documentation in your browser:

   `http://127.0.0.1:5000/docs`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Get all students |
| GET | `/students?branch=CSE` | Filter students by branch |
| GET | `/students/{student_id}` | Get a student by ID |
| POST | `/students` | Create a student |
| PUT | `/students/{student_id}` | Update a student |
| DELETE | `/students/{student_id}` | Delete a student |

### Example POST Request

Send a JSON body to `POST /students`:

```json
{
  "name": "Anant",
  "branch": "CSE"
}
```

### Example Branch Filter

```http
GET /students?branch=CSE
```

Branch filtering is case-insensitive.

## Validation and Error Handling

- `Student` defines the student response fields: `id`, `name`, and `branch`.
- `StudentCreate` validates the fields required when creating or updating a student.
- FastAPI uses these Pydantic models to validate incoming request data.
- If a student ID is not found during retrieval, update, or deletion, the API raises an HTTP 404 error with the detail `Student not found`.

## Result

Successfully implemented a Student Management REST API with FastAPI and Pydantic, supporting CRUD operations, branch-based filtering, validation, and 404 error responses.

## Note

This practical stores student records in an in-memory Python list. Data is temporary and resets when the application restarts; no database persistence is implemented in this task.
