# COMP 3123 — Assignment 1

Student Name: Danuja Shankar\
Student ID: 101515077\
Course: COMP3123 – Full Stack Development

# Description: 
Small REST API with Node.js, Express, MongoDB.

## Tech
- Node.js + Express
- MongoDB (DB name: `comp3123_assigment1`)
- JSON for all requests/responses
- Express Router + MVC-ish structure

## How to Run

git clone https://github.com/Danuja-git/101515077_COMP3123_Assignment1.git
cd 101515077_COMP3123_Assignment1\
npm install 

```bash
cp .env.example .env  # or create .env
npm install
npm run dev
# API on http://localhost:3000
```


## Endpoints (base paths)
User: /api/v1/user
Employee: /api/v1/emp
| Method | Endpoint                      | Status | Purpose                   |
| -----: | ----------------------------- | :----: | ------------------------- |
|   POST | /api/v1/user/signup           |   201  | Create user               |
|   POST | /api/v1/user/login            |   200  | Login (email or username) |
|    GET | /api/v1/emp/employees         |   200  | List employees            |
|   POST | /api/v1/emp/employees         |   201  | Create employee           |
|    GET | /api/v1/emp/employees/:eid    |   200  | Get employee by id        |
|    PUT | /api/v1/emp/employees/:eid    |   200  | Update employee by id     |
| DELETE | /api/v1/emp/employees?eid=XXX |   204  | Delete employee by id     |


## Sample Credentials for Marking
email: johndoe@example.com\
username: johndoe\
password: password123