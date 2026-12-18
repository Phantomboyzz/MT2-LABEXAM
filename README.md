# MT2-LABEXAM: Company Employee Directory Application

Full Stack Development: Web Designing Workshop-3 (Semester 3) — **MT2 Lab Examination (Set F)**

A simple employee directory application built in two independent parts:
- **Part A (`expressApp.js`)**: An Express.js REST API using an in-memory JavaScript array to view, add, update, and delete employees.
- **Part B (`employees.mongodb.js`)**: MongoDB queries (`mongosh` / MongoDB Compass) to search, update, and perform bulk operations on employee records.

---

## Project Structure

```text
MT2-LABEXAM/
|-- package.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- employees.mongodb.js
|-- screenshots/
```

---

## Prerequisites

- **Node.js** (ES modules enabled via `"type": "module"` in `package.json`)
- **Express.js** (`express`)
- **MongoDB** (`mongosh` or MongoDB Compass) for Part B
- **Postman** (or any HTTP client) for testing API endpoints

---

## Setup & Installation

```bash
npm install
```

---

## Part A: Express.js REST API

### Run the Server

```bash
node expressApp.js
```

Expected console output:

```text
Express Server running at http://localhost:5000
```

Open `http://localhost:5000/` and `http://localhost:5000/contact` in a browser, and test the JSON/CRUD endpoints in Postman.

### Endpoints

#### Q1. HTML Responses
| Method | URL | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Returns an HTML welcome message for the company (`200`) |
| `GET` | `/contact` | Returns company name, office address, and working hours in HTML (`200`) |

#### Q2 & Q3. Employee JSON & CRUD Endpoints
| Method | URL | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/employees` | Returns all employees as JSON | `200` |
| `GET` | `/employees?department=IT` | Filters employees by `department` query parameter (returns `[]` if none match) | `200` |
| `GET` | `/employees/:id` | Returns a single employee by `id` | `200`, `404` |
| `POST` | `/employees` | Adds a new employee (validates required fields, positive `salary`, and unique `id`) | `201`, `400`, `409` |
| `PUT` | `/employees/:id` | Updates employee details without changing `id` | `200`, `400`, `404` |
| `DELETE` | `/employees/:id` | Deletes an employee by `id` | `200`, `404` |

#### Q4. Middleware & Error Handling
- **Request Logging**: Logs `METHOD URL` for every incoming request.
- **404 Handler**: Returns `{ "message": "Route not found" }` with status `404` for unknown routes.
- **Error-Handling Middleware**: Returns `400` for invalid JSON in the request body, and `500` for any other server error.

### Sample `POST /employees` Request

Select **Body -> raw -> JSON** in Postman:

```json
{
  "id": 4,
  "name": "Arjun Bose",
  "department": "IT",
  "designation": "Developer",
  "salary": 58000,
  "leavesLeft": 14
}
```

Expected response (`201 Created`):

```json
{
  "message": "Employee added successfully",
  "employee": {
    "id": 4,
    "name": "Arjun Bose",
    "department": "IT",
    "designation": "Developer",
    "salary": 58000,
    "leavesLeft": 14
  }
}
```

---

## Part B: MongoDB Queries

1. Start your local MongoDB server.
2. Open `mongosh` or MongoDB Compass.
3. Run the setup block in `employees.mongodb.js` once to switch to `companyDB` and insert the 6 initial employee documents.
4. Run **Q5 to Q9** in order:
   - **Q5 (New joining)**: Insert employee `id: 7` (`Meera Joshi`, IT, Developer, salary `58000`, leavesLeft `15`) and display all IT employees.
   - **Q6 (Salary search)**: Display only `name` and `salary` for employees with salary between `45000` and `55000` inclusive.
   - **Q7 (Leave planning)**: List `HR` and `Finance` employees with `leavesLeft >= 1`, sorted by `salary` descending.
   - **Q8 (Yearly increment)**: Increase salary of all `IT` employees by `4000`, and add `"team-lead"` to `skills` for employee `id: 2` using `$addToSet`.
   - **Q9 (End-of-month update)**: Single ordered `bulkWrite()` call to insert employee `id: 8`, decrement `leavesLeft` of employee `1` by `2`, upsert salary `40000` for employee `25`, and delete all employees with `leavesLeft: 0`.

---

## Screenshots Checklist

Save the required screenshots in `screenshots/` before final push:
1. Running Express server in terminal
2. Browser output for `/` and `/contact`
3. Postman `GET`, `POST`, `PUT`, and `DELETE` requests
4. At least one error response (`400`, `404`, or `409`)
5. Output of each MongoDB query (`Setup`, `Q5`–`Q9`)

---

## GitHub Submission

After adding your screenshots to `screenshots/`, create an empty repository named `MT2-LABEXAM` on GitHub and push:

```bash
git add README.md screenshots
git commit -m "Add documentation and screenshots"
git branch -M main
git remote add origin https://github.com/<username>/MT2-LABEXAM.git
git push -u origin main
```
