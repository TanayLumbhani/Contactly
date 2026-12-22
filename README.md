# Contactly — Your Connections. Organized.

A modern, full-stack contact management application built using the MERN stack. Contactly helps users organize, manage, search, and maintain their important contacts through a clean and responsive interface.

## Features

- **Dashboard:** View contact statistics and recently saved contacts.
- **Contact Management:** Add, edit, view, and delete contacts.
- **Search:** Quickly find contacts by name, email, or phone number.
- **Favorites:** Mark important contacts and access them separately.
- **Data Management:** Export contacts as a JSON backup.
- **MongoDB Integration:** Store contact information persistently in MongoDB Atlas.
- **Responsive Design:** Optimized for desktop, tablet, and mobile screens.

## Technology Stack

**Frontend**

- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router
- Lucide React

**Backend**

- Node.js
- Express.js
- Mongoose
- REST API

**Database**

- MongoDB Atlas

**Development Tools**

- Visual Studio Code
- Git
- GitHub
- npm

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
│   └── server.js
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/TanayLumbhani/Contactly.git
```

### 2. Navigate to the project

```bash
cd Contactly
```

### 3. Install frontend dependencies

```bash
cd client
npm install
```

### 4. Install backend dependencies

Open another terminal:

```bash
cd Contactly/server
npm install
```

### 5. Configure environment variables

Create a `.env` file inside the `server` folder.

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB value with your own MongoDB Atlas connection string.

**Never upload your actual `.env` file or database credentials to GitHub.**

### 6. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 7. Start the frontend

From the `client` directory, open another terminal:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint                     | Description            |
| ------ | ---------------------------- | ---------------------- |
| GET    | `/api/contacts`              | Get all contacts       |
| GET    | `/api/contacts/:id`          | Get a single contact   |
| POST   | `/api/contacts`              | Create a contact       |
| PUT    | `/api/contacts/:id`          | Update a contact       |
| DELETE | `/api/contacts/:id`          | Delete a contact       |
| PATCH  | `/api/contacts/:id/favorite` | Toggle favorite status |

## Database Schema

Each contact contains:

| Field     | Type    | Description           |
| --------- | ------- | --------------------- |
| name      | String  | Contact name          |
| email     | String  | Contact email         |
| phone     | String  | Contact phone number  |
| initials  | String  | Contact initials      |
| favorite  | Boolean | Favorite status       |
| createdAt | Date    | Creation timestamp    |
| updatedAt | Date    | Last update timestamp |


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

This project helped develop practical experience in:

- Full-stack web development.
- Building RESTful APIs using Express.js.
- Managing MongoDB databases with Mongoose.
- Connecting React applications to backend APIs.
- Performing CRUD operations.
- Managing application state using React Context API.
- Implementing search and filtering.
- Using Git and GitHub for version control.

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
