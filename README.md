# 📚 Course Registration System

A full-stack Course Registration System that allows students to browse available courses, register for courses, and view their enrolled courses. The application provides a simple and user-friendly interface with a Spring Boot backend and MySQL database for efficient course management.

---

## 🚀 Features

- 📖 View all available courses
- 📝 Register for a course
- ✅ View enrolled courses
- 🔄 Manage course registration
- 📱 Responsive and user-friendly interface
- 💾 Store course and student data in MySQL database

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Spring Boot
- Java
- REST API

### Database
- MySQL

### Tools
- VS Code
- Eclipse / IntelliJ IDEA
- Git
- GitHub
- Maven

---

## 📂 Project Structure

```
Course-Registration-System/
│
├── frontend/
│   ├── index.html
│   ├── available.html
│   ├── register.html
│   ├── enrolled.html
│   ├── myscript.js
│   └── styles.css
│
└── backend/
    ├── src/
    ├── pom.xml
    ├── mvnw
    └── application.properties
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Devadharshini-2005/Course-Registration-System.git
```

### 2. Navigate to the Project

```bash
cd Course-Registration-System
```

### 3. Configure MySQL

- Create a MySQL database.
- Update the database credentials in:

```
backend/src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/course_registration
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

### 4. Run the Spring Boot Application

```bash
cd backend
mvn spring-boot:run
```

### 5. Open the Frontend

Open the HTML files from the `frontend` folder in your browser or use Live Server.

---

## 📸 Screens

- Home Page
- Available Courses
- Course Registration
- Enrolled Courses

---

## 📚 Learning Outcomes

- Developed REST APIs using Spring Boot.
- Connected Spring Boot with MySQL.
- Implemented CRUD operations.
- Integrated frontend with backend APIs.
- Practiced full-stack web application development.
- Managed project version control using Git and GitHub.

---

## 👩‍💻 Author

**Devadharshini S**

GitHub: https://github.com/Devadharshini-2005

---

⭐ If you found this project useful, consider giving it a star!
