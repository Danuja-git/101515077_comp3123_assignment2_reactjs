# 101515077 COMP3123 – Assignment 2

Full-stack **Employee Management System** built with **Node.js / Express / MongoDB** and a **React** frontend.  
The app supports secure authentication, full employee CRUD, department/position search, and profile picture uploads.  
Both backend and frontend are included in this repository and can be run either locally or via **Docker Compose**.

---

## 🗂 Project Structure

```text
.
├── backend/                         # Node.js + Express + MongoDB API (Assignment 1)
│   ├── src/                         # Routes, controllers, models, middleware
│   ├── uploads/                     # Stored profile images
│   ├── .env                         # Local dev environment (not committed)
│   └── .env.docker                  # Docker-specific env (used by docker-compose)
│
├── frontend/                        # React app (Assignment 2 UI)
│   ├── src/
│   │   ├── api/                     # Axios client + API helpers
│   │   ├── pages/                   # Login, Signup, Employees list, forms, etc.
│   │   └── components/              # Shared UI components
│   └── .env                         # REACT_APP_API_BASE_URL for local dev
│
├── docker-compose.yml               # Spins up Mongo + backend + frontend
└── README.md
```

Tech Stack
-----------

###  Backend

*   Node.js, Express
    
*   MongoDB, Mongoose
    
*  JWT authentication
    
*   Multer (profile image upload)

*   .env, CORS
    

### Frontend

* React (CRA)

* React Router

* Axios

* React context / hooks

* Basic CSS / Bootstrap-style layout
    

###  Employee Search

*   Filter by **department**
    
*   Filter by **position**
    
*   Clear button resets filters and reloads full list
    

🛠️ Tech Stack
--------------

| Technology              | Usage                                                             |
| ----------------------- | ----------------------------------------------------------------- |
| **React**               | Frontend UI                                                       |
| **React Router**        | Page navigation                                                   |
| **Axios**               | API communication                                                 |
| **React-Bootstrap**     | UI components                                                     |
| **Context API**         | Authentication state                                              |
| **Class Components**    | EmployeeTable component                                           |
| **Function Components** | All pages & navbar                                                |
| **Hooks**               | `useState`, `useEffect`, `useContext`, `useNavigate`, `useParams` |


🔗 Backend API Used (Assignment 1)
----------------------------------
| Method | Endpoint                        | Purpose            |
| ------ | ------------------------------- | ------------------ |
| POST   | `/api/v1/user/signup`           | Register user      |
| POST   | `/api/v1/user/login`            | Login              |
| GET    | `/api/v1/emp/employees`         | List all employees |
| GET    | `/api/v1/emp/employees/search`  | Search employees   |
| POST   | `/api/v1/emp/employees`         | Create employee    |
| GET    | `/api/v1/emp/employees/:eid`    | Get employee by ID |
| PUT    | `/api/v1/emp/employees/:eid`    | Update employee    |
| DELETE | `/api/v1/emp/employees?eid=xxx` | Delete employee    |


⚙️ Environment Setup
--------------------

Backend – .env (local dev) 

Create backend/.env:

```bash 
PORT=3000
MONGO_URI=mongodb://localhost:27017/comp3123_assignment2
JWT_SECRET=supersecretjwtkey
CORS_ORIGIN=http://localhost:3000
```

Backend – .env.docker (used by Docker Compose)

Create backend/.env.docker:

```bash
PORT=3000
MONGO_URI=mongodb://comp3123-mongo:27017/comp3123_assignment2
JWT_SECRET=supersecretjwtkey
CORS_ORIGIN=http://localhost:3001
```

Frontend – .env (local dev)

Create frontend/.env:

`
REACT_APP_API_BASE_URL=http://localhost:3000/api/v1   `


▶️ Running the Project (without docker)
------------------------------
Backend 

``` bash
cd backend
npm install
npm start          
```

Frontend

```bash 
cd frontend
npm install
npm start          
```

Make sure your **backend** is also running.

## 🐳 Running with Docker Compose (recommended)

From the project root:

```bash
docker-compose up --build
```
This will start:

comp3123-mongo – MongoDB on 27017:27017\
comp3123-backend – Express API on 3000:3000\
comp3123-frontend – React app on 3001:3000

Once all containers are green in Docker Desktop:

Open the app: http://localhost:3001 \
API is accessible at: http://localhost:3000/api/v1

