# LMS Platform – Technical Documentation

---

## 1. Introduction

The **LMS (Learning Management System) Platform** is a web-based application designed to facilitate online learning. It allows users to register, log in, and access learning resources based on their roles (student or instructor).

The system is built using the **MERN stack (MongoDB, Express.js, React.js, Node.js)** and follows a scalable client-server architecture.

---

## 2. System Architecture

The application follows a **three-tier architecture**:

### 2.1 Frontend (Client)

* Built using **React.js**
* Implements a **Single Page Application (SPA)**
* Communicates with backend via REST APIs
* Handles user interface and user experience

### 2.2 Backend (Server)

* Built using **Node.js and Express.js**
* Handles:

  * Business logic
  * API routing
  * Authentication & authorization
* Sends and receives JSON data

### 2.3 Database

* Uses **MongoDB**
* Stores data in **JSON-like documents**
* Managed using **Mongoose ODM**

---

## 3. Authentication Mechanism

The platform uses **JWT (JSON Web Tokens)** for authentication.

### Workflow:

1. User registers or logs in
2. Server validates credentials
3. JWT token is generated
4. Token is sent to the client
5. Client stores token (e.g., localStorage)
6. Token is included in future API requests

---

## 4. Database Schema

### 4.1 User Model (`User`)

```javascript
{
  name: String,
  email: {
    type: String,
    unique: true,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['student', 'instructor'],
    default: 'student'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

### Field Description:

* **name**: Full name of the user
* **email**: Unique email used for login
* **password**: Encrypted password (hashed)
* **role**: Defines user type (student/instructor)
* **createdAt**: Timestamp of account creation

---

## 5. API Endpoints

### 5.1 Authentication APIs

| Method | Endpoint      | Description         |
| ------ | ------------- | ------------------- |
| POST   | /api/register | Register a new user |
| POST   | /api/login    | Authenticate user   |

---

## 6. Project Structure

```
LMS-Platform/
│
├── client/               # React Frontend
│   ├── src/
│   └── package.json
│
├── server/               # Node.js Backend
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── package.json
│
├── .gitignore            # Git ignore file
├── README.md             # Project overview
├── DOCUMENTATION.md      # Technical documentation
```

---

## 7. Installation and Setup

### 7.1 Clone the Repository

```bash
git clone https://github.com/dharshana2806/LMS-Platform.git
cd LMS-Platform
```

### 7.2 Backend Setup

```bash
cd server
npm install
npm start
```

### 7.3 Frontend Setup

```bash
cd client
npm install
npm start
```

---

## 8. Technologies Used

### Frontend

* React.js
* HTML5
* CSS3
* JavaScript (ES6+)

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Tools & Others

* Git & GitHub
* VS Code
* Postman (API testing)

---

## 9. Features

* User Registration & Login
* Role-based Access (Student / Instructor)
* Secure Authentication using JWT
* RESTful API architecture
* Modular and scalable project structure

---

## 10. Future Enhancements

* Course creation and management
* Video lecture integration
* Assignment submission system
* Progress tracking dashboard
* Admin panel

---

## 11. Conclusion

The LMS Platform provides a strong foundation for building scalable and secure online learning systems. With a modular architecture and modern technologies, it can be extended with advanced features in future development phases.

---
