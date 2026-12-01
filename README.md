# Backend Development Portfolio

**Student Name:** Anant Chaudhary  
**Global ID:** Add your Global ID *(placeholder — update as needed)*  
**Live Portfolio:** [https://chaudharyanant684-spec.github.io/BACKEND-DEVELOPMENT/](https://chaudharyanant684-spec.github.io/BACKEND-DEVELOPMENT/)  
**Repository:** [https://github.com/chaudharyanant684-spec/BACKEND-DEVELOPMENT](https://github.com/chaudharyanant684-spec/BACKEND-DEVELOPMENT)

---

## Project Introduction

This repository documents my **Backend Development** coursework, laboratory experiments, theory assignments, containerization practicals, and full-stack backend projects. It tracks hands-on progression from HTML5 and ES6 client-side fundamentals to Node.js, Express.js, EJS templating, MongoDB, PostgreSQL JSONB, Python (Flask, FastAPI, Django, SQLAlchemy), and Docker.

A static portfolio website (`index.html`, `styles.css`, `script.js`) is hosted directly from the `main` branch using GitHub Pages with `.nojekyll` enabled so Markdown coursework docs containing Django/EJS template examples deploy cleanly without Liquid syntax conflicts.

---

## Repository Structure

```text
BACKEND-DEVELOPMENT/
├── .nojekyll                         # Bypass Jekyll/Liquid processing on GitHub Pages
├── .gitignore                        # Ignore dependencies, virtualenvs, bytecode, and .env
├── index.html                        # GitHub Pages Backend Development Portfolio homepage
├── styles.css                        # Dark-themed responsive portfolio stylesheet
├── script.js                         # Interactive navigation, active-section observer & lab filters
├── README.md                         # Root project documentation
├── package.json                      # Root Node.js dependencies
├── backend-project/
│   └── app.py                        # Flask Student Management JSON API
├── Docker-Learning-Practicals/
│   ├── README.md                     # Docker fundamentals & practical topics overview
│   ├── 05-Docker-Compose/
│   │   └── compose.yaml              # Multi-container Nginx + Redis Compose stack
│   └── 06-Java-Docker/
│       ├── Dockerfile                # Java 21 container image definition
│       └── Hello.java                # Sample Java application
├── LAB/
│   ├── README.md                     # Master Lab Index
│   ├── EXP1/                         # HTML5 semantic elements, forms & interactive components
│   ├── EXP5/                         # JS arrays, objects, functions & library book utility
│   ├── EXP7_8/                       # ES6 To-Do List with DOM manipulation & event delegation
│   ├── Exp12A/                       # Express.js routing, parameters & EJS templating
│   ├── EXP12B/                       # Cookies & session management in Express.js
│   ├── Experiment 13A/               # Express.js & Mongoose user management system
│   ├── Experiment 13B/               # Authenticated REST API (JWT + bcryptjs + Todo CRUD)
│   ├── Exp15django_todo_app/         # Django MVT To-Do web application with SQLite & Admin
│   └── Notes Management App/         # Full-stack Express 5 + EJS + native MongoDB Notes App
└── THEORY/
    ├── Assignment2/                  # PostgreSQL JSONB, GIN indexing & MongoDB comparison
    ├── Assignment3/                  # Microservices service discovery (Consul, Eureka, routing)
    ├── Lecture15/                    # SQLAlchemy (SQLite) & Mongoose validation data modeling
    ├── Task_3/                       # FastAPI Student Management CRUD API with Pydantic
    ├── backend-project/              # Flask Student Management API
    ├── express-demo/                 # Express.js & EJS students demo
    └── views/                        # EJS views for Express theory demos
```

---

## Daily Log

| Stage | Focus Area | Key Work & Links |
|---|---|---|
| Stage 01 | HTML5 Web Fundamentals | Semantic layout, forms, tables, multimedia & `<dialog>` in [LAB/EXP1](./LAB/EXP1/README.md) |
| Stage 02 | JavaScript & ES6 DOM | Data utilities & ES6 To-Do app in [LAB/EXP5](./LAB/EXP5/README.md) and [LAB/EXP7_8](./LAB/EXP7_8/README.md) |
| Stage 03 | Express, EJS & State | Routing, EJS views, cookies & sessions in [LAB/Exp12A](./LAB/Exp12A/README.md), [LAB/EXP12B](./LAB/EXP12B/README.md), and [THEORY/express-demo/Server.js](./THEORY/express-demo/Server.js) |
| Stage 04 | MongoDB & JWT Auth | Mongoose user management & JWT Todo REST API in [LAB/Experiment 13A](./LAB/Experiment%2013A/README.md) and [LAB/Experiment 13B](./LAB/Experiment%2013B/README.md) |
| Stage 05 | Data Modeling | SQLAlchemy (SQLite) & Mongoose validation in [THEORY/Lecture15](./THEORY/Lecture15/README.md) |
| Stage 06 | Full-Stack Web Apps | Native MongoDB Notes App in [LAB/Notes Management App](./LAB/Notes%20Management%20App/README.md) & Django To-Do App in [LAB/Exp15django_todo_app](./LAB/Exp15django_todo_app/README.md) |
| Stage 07 | Python REST APIs | Flask API ([backend-project/app.py](./backend-project/app.py)) & FastAPI CRUD API ([THEORY/Task_3/main.py](./THEORY/Task_3/main.py)) |
| Stage 08 | Docker & Architecture | Docker Compose & Java Docker ([Docker-Learning-Practicals](./Docker-Learning-Practicals/README.md)), PostgreSQL JSONB ([Assignment 2](./THEORY/Assignment2/README.md)), Service Discovery ([Assignment 3](./THEORY/Assignment3/README.md)) |

---

## Lab Experiments

All laboratory practicals live in [`LAB/`](./LAB/README.md):

- **Experiment 01 — HTML5 Semantic Elements, Forms, Multimedia & Interactive Tags:** [LAB/EXP1](./LAB/EXP1/README.md)
- **Experiment 05 — JavaScript Arrays, Objects, Functions & Library Utility:** [LAB/EXP5](./LAB/EXP5/README.md)
- **Experiment 07 & 08 — ES6, DOM Manipulation & Event Handling (To-Do App):** [LAB/EXP7_8](./LAB/EXP7_8/README.md)
- **Experiment 12A — Node.js, Express.js Routing, Parameters & EJS Templating:** [LAB/Exp12A](./LAB/Exp12A/README.md)
- **Experiment 12B — Cookies and Session Management in Express.js:** [LAB/EXP12B](./LAB/EXP12B/README.md)
- **Experiment 13A — Express.js & Mongoose User Management System:** [LAB/Experiment 13A](./LAB/Experiment%2013A/README.md)
- **Experiment 13B — Authenticated REST API (JWT + bcryptjs + Todo CRUD):** [LAB/Experiment 13B](./LAB/Experiment%2013B/README.md)
- **Experiment 15 — Django To-Do Web Application (MVT + SQLite + Admin):** [LAB/Exp15django_todo_app](./LAB/Exp15django_todo_app/README.md)

### Lab Exam / Full-Stack Mini-Project

- **Notes Management Application (Express 5 + EJS + Native MongoDB Driver):** [LAB/Notes Management App](./LAB/Notes%20Management%20App/README.md)

---

## Theory Assignments & Practice

All theory assignments and lecture implementations live in [`THEORY/`](./THEORY):

- **Assignment 2 — PostgreSQL as SQL + NoSQL (JSONB & GIN Indexing):** [THEORY/Assignment2/README.md](./THEORY/Assignment2/README.md)
- **Assignment 3 — Microservices Service Discovery (Consul, Eureka & Dynamic Routing):** [THEORY/Assignment3/README.md](./THEORY/Assignment3/README.md)
- **Lecture 15 — Data Modeling with SQLAlchemy & Mongoose Validation:** [THEORY/Lecture15/README.md](./THEORY/Lecture15/README.md)
- **Task 3 — FastAPI Student Management API (Pydantic & CRUD):** [THEORY/Task_3/main.py](./THEORY/Task_3/main.py)
- **Flask Student Management API:** [THEORY/backend-project/app.py](./THEORY/backend-project/app.py) & [backend-project/app.py](./backend-project/app.py)
- **Express + EJS Students Demo:** [THEORY/express-demo/Server.js](./THEORY/express-demo/Server.js)

---

## Docker Practicals

Containerization practicals live in [`Docker-Learning-Practicals/`](./Docker-Learning-Practicals/README.md):

- **Overview & Core Concepts:** Docker Basics, Images & Containers, Volumes & Bind Mounts, Networking ([Docker-Learning-Practicals/README.md](./Docker-Learning-Practicals/README.md))
- **05-Docker-Compose:** Multi-container `nginx:alpine` + `redis:alpine` stack with persistent `redis-data` volume ([compose.yaml](./Docker-Learning-Practicals/05-Docker-Compose/compose.yaml))
- **06-Java-Docker:** Containerized Java 21 build using `eclipse-temurin:21-jdk` ([Dockerfile](./Docker-Learning-Practicals/06-Java-Docker/Dockerfile), [Hello.java](./Docker-Learning-Practicals/06-Java-Docker/Hello.java))

---

## Technologies Used

- **Languages:** JavaScript (ES6+), Python 3, HTML5, CSS3, Java 21, SQL
- **Backend Frameworks:** Node.js, Express.js (v4 & v5), Django, FastAPI, Flask, EJS
- **Databases & Modeling:** MongoDB (Native Driver & Mongoose ODM), PostgreSQL (JSONB & GIN Indexing), SQLite, SQLAlchemy ORM, Redis
- **Security & State:** JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `express-session`, `cookie-parser`, Pydantic, Django CSRF
- **DevOps & Tooling:** Docker, Docker Compose, Nginx, Uvicorn, Nodemon, Git, GitHub Pages
