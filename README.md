# Community Connect 🌍

**Connect. Share. Grow Together.**

Community Connect is a full-stack community platform designed to bring people together through a shared digital space. It allows users to create accounts, manage their profiles, publish posts, interact with community content, and participate in discussions through comments.

The project is being developed using React, Node.js, Express, and MongoDB, with a focus on authentication, responsive design, and interactive community features.

---

## 📌 Project Overview

Community Connect aims to provide a simple and accessible platform where community members can:

- Register and create personal accounts.
- Log in securely.
- Manage and update their profiles.
- Create and share posts.
- View posts shared by other members.
- Comment on community posts.
- Delete their own posts.
- Access protected pages after authentication.

---

## 🚀 Technologies Used

### Frontend
- React
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm
- MongoDB Atlas

---

## 📂 Project Structure

```text
community-connect/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Profile.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── profileController.js
│   │   ├── postController.js
│   │   └── commentController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Comment.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── profileRoutes.js
│   │   ├── postRoutes.js
│   │   └── commentRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ✨ Key Features

### 1. User Authentication
- User registration.
- User login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected application routes.
- Logout functionality.

### 2. User Profiles
- View personal profile information.
- Update name and biography.
- Display registered email address.

### 3. Community Posts
- Create new posts.
- View community posts.
- Display post authors and publication dates.
- Delete your own posts.

### 4. Comments
- View comments on posts.
- Add comments to community discussions.
- Display comment authors.

### 5. Responsive Interface
- Modern landing page.
- Registration and login forms.
- Dashboard layout.
- Profile management interface.
- Responsive styling for different screen sizes.

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB database.
- Visual Studio Code.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd community-connect
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Replace the placeholder values with your own configuration. Never publish your actual `.env` file or database credentials.

Start the backend:

```bash
npm run dev
```

The backend should run at:

```text
http://localhost:5000
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local development address provided by Vite, usually:

```text
http://localhost:5173
```

---

## 🔗 API Endpoints

The backend API uses the base URL:

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in an existing user |

### Profiles

| Method | Endpoint | Description |
|---|---|---|
| GET | `/profile` | Retrieve user profile |
| PUT | `/profile` | Update user profile |

### Posts

| Method | Endpoint | Description |
|---|---|---|
| GET | `/posts` | Retrieve community posts |
| POST | `/posts` | Create a new post |
| DELETE | `/posts/:id` | Delete your own post |

### Comments

| Method | Endpoint | Description |
|---|---|---|
| GET | `/comments/:postId` | Retrieve comments for a post |
| POST | `/comments/:postId` | Add a comment |

---

## 🔐 Security

The application uses:

- Password hashing with bcryptjs.
- JSON Web Tokens for authentication.
- Authentication middleware for protected routes.
- Environment variables for sensitive configuration.
- Ownership checks when deleting posts.

---

## 🧪 Testing

The application will be tested to verify:

- User registration and login.
- Authentication and protected routes.
- Profile retrieval and updates.
- Creating and displaying posts.
- Deleting posts.
- Adding and retrieving comments.
- Frontend and backend communication.
- Responsive interface behavior.

---

## 🛠️ Current Development Status

Community Connect is under active development.

| Component | Status |
|---|---|
| Frontend setup | Completed |
| Backend setup | Completed |
| Authentication implementation | Implemented |
| Profile management | Implemented |
| Posts functionality | Implemented |
| Comments functionality | Implemented |
| UI styling | Implemented |
| Integration testing | In progress |
| Deployment | Pending |

---

## 🔮 Future Improvements

Potential future enhancements include:

- Profile picture uploads.
- Like and reaction functionality.
- Post editing.
- Search and filtering.
- Notifications.
- Real-time discussions.
- Improved user experience and accessibility.
- Deployment with a public live demo.

---
