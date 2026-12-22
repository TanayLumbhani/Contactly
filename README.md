
<p align="center">
  <img src="screenshots/contactly-banner.png" alt="Contactly - Your connections. Organized." width="100%">
</p>


# Contactly – Contact Management Application

<p align="center">
  <strong>Your connections. Organized.</strong>
</p>

<p align="center">
  A modern, full-stack contact management application built
  using the MERN stack.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
</p>

<p align="center">
  <img src="screenshots/dashboard.png" alt="Contactly Dashboard" width="850" />
</p>

---

## About the Project

Contactly is a full-stack contact management web application
that helps users organize and manage their personal contacts
through a clean and user-friendly interface.

The application allows users to add, view, edit, delete,
search, and mark contacts as favorites. Contact information
is stored in MongoDB through a RESTful API built with
Node.js and Express.js.





## Features

- **Dashboard:** View contact statistics and recently saved contacts.
- **Contact Management:** Add, edit, view, and delete contacts.
- **Search:** Quickly find contacts by name, email, or phone number.
- **Favorites:** Mark important contacts and access them separately.
- **Data Management:** Export contacts as a JSON backup.
- **MongoDB Integration:** Store contact information persistently in MongoDB Atlas.
- **Responsive Design:** Optimized for desktop, tablet, and mobile screens.



## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router
- Lucide React

### Backend
- Node.js
- Express.js
- Mongoose
- REST API

### Database
- MongoDB Atlas

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm



## System Architecture

Contactly follows a client-server architecture using the MERN stack.

The application consists of three main layers:

1. **Frontend Layer:** React.js provides the user interface and handles user interactions.
2. **Backend Layer:** Node.js and Express.js process HTTP requests and expose RESTful API endpoints.
3. **Database Layer:** MongoDB Atlas stores contact records, while Mongoose manages database operations.

### Application Workflow

1. The user interacts with the React frontend.
2. React components use Axios to send HTTP requests to the backend API.
3. Express.js receives and processes the requests.
4. Mongoose communicates with MongoDB Atlas to perform database operations.
5. The backend returns the response in JSON format.
6. React updates the interface with the latest contact information.

### Architecture Diagram


           USER
             |
             v
      REACT FRONTEND
             |
             | Axios HTTP Request
             v
    NODE.JS + EXPRESS.JS
          BACKEND
             |
             | Mongoose
             v
       MONGODB ATLAS
             |
             | Database Response
             v
     EXPRESS.JS RESPONSE
             |
             v
      REACT UI UPDATE



## Project Structure

```text

Contactly/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── .gitignore
│   └── server.js
│
├── screenshots/
│   ├── dashboard.png
│   ├── all-contacts.png
│   ├── favorites.png
│   └── settings.png
│
├── .gitignore
└── README.md

```


## Installation and Setup

Follow these steps to run Contactly locally.

### Prerequisites

Make sure you have installed:

- Node.js (LTS version)
- npm
- Git
- A MongoDB Atlas account

### 1. Clone the repository

```bash
git clone https://github.com/TanayLumbhani/Contactly.git
```

### 2. Navigate to the project directory

```bash
cd Contactly
```

### 3. Install frontend dependencies

```bash
cd client
npm install
```

### 4. Install backend dependencies

Open a second terminal from the project root directory:

```bash
cd server
npm install
```

### 5. Configure environment variables

Inside the `server` directory, create a file named `.env`.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 6. Start the backend server

In the backend terminal:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 7. Start the frontend application

In the frontend terminal:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Contactly is now ready to use!



## API Documentation

Contactly provides a RESTful API built with Express.js and MongoDB.

**Base URL:** `http://localhost:5000/api/contacts`

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all contacts |
| GET | `/:id` | Retrieve a contact by ID |
| POST | `/` | Create a new contact |
| PUT | `/:id` | Update an existing contact |
| DELETE | `/:id` | Delete a contact |
| PATCH | `/:id/favorite` | Toggle favorite status |

### Contact Object

Example contact data:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "initials": "JD",
  "favorite": false
}
```

### HTTP Methods

- **GET:** Fetches contact information.
- **POST:** Adds a new contact.
- **PUT:** Updates existing contact details.
- **DELETE:** Removes a contact.
- **PATCH:** Changes a contact's favorite status.

### API Features

- RESTful routing using Express.js.
- Database operations using Mongoose.
- JSON request and response handling.
- MongoDB ObjectId-based contact identification.



## Database Design

Contactly uses MongoDB Atlas as its database and Mongoose to define and manage contact records.

### Contact Schema

Each contact is stored as a document in the `contacts` collection.

| Field | Data Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Automatically generated | Unique contact identifier |
| `name` | String | Yes | Contact's full name |
| `email` | String | Yes | Contact's email address |
| `phone` | String | Yes | Contact's phone number |
| `initials` | String | No | Contact initials; defaults to an empty string |
| `favorite` | Boolean | No | Indicates whether the contact is a favorite; defaults to `false` |
| `createdAt` | Date | Automatically generated | Record creation timestamp |
| `updatedAt` | Date | Automatically generated | Last modification timestamp |

### Example MongoDB Document

```json
{
  "_id": "675a12345678901234567890",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "initials": "JD",
  "favorite": false,
  "createdAt": "2026-12-22T10:00:00.000Z",
  "updatedAt": "2026-12-22T10:00:00.000Z"
}
```

### Database Features

- Mongoose schema validation.
- Required fields for name, email, and phone.
- Automatic timestamps using Mongoose.
- Email values are stored in lowercase.
- Automatic trimming of whitespace from name, email, and phone.
- Default values for initials and favorite status.



## Screenshots

### Dashboard
![Contactly Dashboard](screenshots/dashboard.png)

### All Contacts
![All Contacts](screenshots/all-contacts.png)

### Favorites
![Favorites](screenshots/favorites.png)

### Settings
![Settings](screenshots/settings.png)



## Learning Outcomes

Developing Contactly provided practical experience in full-stack web development and modern application development workflows.

### Technical Skills

- Building responsive user interfaces using React.js.
- Developing RESTful APIs using Node.js and Express.js.
- Designing MongoDB schemas using Mongoose.
- Performing CRUD operations with MongoDB.
- Integrating frontend and backend using Axios.
- Managing shared application state using React Context API.
- Implementing search, filtering, and favorites functionality.
- Handling asynchronous API requests and application errors.

### Development Skills

- Organizing a full-stack project using a structured folder architecture.
- Managing project dependencies using npm.
- Configuring environment variables securely.
- Testing API endpoints and database operations.
- Using Git and GitHub for version control.
- Writing project documentation and maintaining a README.

### Practical Experience

This project strengthened my understanding of how frontend applications communicate with backend services and how databases support real-world web applications.


## Future Improvements

- User authentication and authorization.
- Profile management.
- Contact import functionality.
- Advanced filtering and sorting.
- Cloud deployment.

## Author

**Tanay Umeshbhai Lumbhani**

GitHub: [@TanayLumbhani](https://github.com/TanayLumbhani)

---

*Built as a full-stack web development internship project.*
