# 🏡 Airbnb – Full Stack Property Rental Platform

\<p align="center">
&#x20; \<b>A Modern Airbnb-Inspired Full Stack Web Application\</b>
&#x20; \<br/>
&#x20; Explore. Discover. List. Experience.
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" />
&#x20; \<img src="[https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge\&logo=node.js\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Express.js-Framework-black?style=for-the-badge&logo=express](https://img.shields.io/badge/Express.js-Framework-black?style=for-the-badge\&logo=express)" />
&#x20; \<img src="[https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)" />
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Authentication-JWT-orange?style=flat-square](https://img.shields.io/badge/Authentication-JWT-orange?style=flat-square)" />
&#x20; \<img src="[https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=flat-square&logo=tailwindcss](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=flat-square\&logo=tailwindcss)" />
&#x20; \<img src="[https://img.shields.io/badge/Status-Development-blue?style=flat-square](https://img.shields.io/badge/Status-Development-blue?style=flat-square)" />
\</p>

---

## 🌟 About The Project

Airbnb is a full-stack property rental platform inspired by Airbnb, designed to provide users with a seamless experience for exploring and managing property listings.

The application allows users to create accounts, securely log in, explore available properties, upload property images, and manage their own listings.

Built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**, this project demonstrates practical implementation of full-stack development concepts, REST APIs, authentication, database integration, and cloud-based image storage.

## ✨ Key Features

- 🔐 **User Authentication** – Secure signup and login functionality.
- 🛡️ **JWT Authorization** – Protected routes using JSON Web Tokens.
- 🔑 **Password Encryption** – Secure password hashing using bcrypt.
- 🏠 **Property Listings** – Create and manage property listings.
- 🔍 **Property Search** – Explore and search available listings.
- ✏️ **Update Listings** – Edit existing property information.
- 🗑️ **Delete Listings** – Remove property listings.
- 🖼️ **Image Upload** – Upload and manage property images using Cloudinary.
- 🗄️ **Database Integration** – Store user and listing information using MongoDB.

## 🛠️ Tech Stack

| Technology   | Purpose              |
| ------------ | -------------------- |
| React.js     | Frontend Development |
| JavaScript   | Application Logic    |
| Tailwind CSS | UI Styling           |
| Node.js      | Backend Runtime      |
| Express.js   | REST API Development |
| MongoDB      | Database             |
| Mongoose     | Database Modeling    |
| JWT          | Authentication       |
| bcryptjs     | Password Hashing     |
| Cloudinary   | Image Storage        |
| Git & GitHub | Version Control      |

## 📂 Project Structure

```text
Airbnb/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── README.md
```

*Note: The structure above represents the main project organization.*

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Vivek9310/Airbnb.git
```

### 2️⃣ Navigate to the Project

```bash
cd Airbnb
```

### 3️⃣ Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure your environment variables:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:

```bash
npm run dev
```

### 4️⃣ Setup Frontend

Open another terminal:

```bash
cd Airbnb/frontend
npm install
npm run dev
```

The frontend will run on the local Vite development server.

## 🔐 Authentication Workflow

1. Users register with their account details.
2. Passwords are hashed using bcryptjs before storing them.
3. During login, credentials are validated.
4. A JWT token is generated after successful authentication.
5. The token is stored in an HTTP-only cookie.
6. Protected routes verify authentication before allowing access.

## 📸 Screenshots

*Add your actual project screenshots here.*

\<!-- Example: ![Home Page]\(screenshots/home.png) ![Login Page]\(screenshots/login.png) ![Property Listings]\(screenshots/listings.png) -->

## 🎯 What I Learned

Through this project, I gained practical experience in:

- Building full-stack applications using the MERN stack.
- Developing and integrating RESTful APIs.
- Implementing JWT-based authentication and authorization.
- Managing application data using MongoDB and Mongoose.
- Handling image uploads using Cloudinary.
- Working with React components, hooks, and routing.
- Connecting frontend applications with backend services.
- Understanding real-world CRUD operations and application workflows.

## 🚀 Future Improvements

- ⭐ Property reviews and ratings.
- 📅 Booking and reservation system.
- 💳 Online payment integration.
- ❤️ Wishlist functionality.
- 📍 Interactive maps and location-based search.

## 👨‍💻 Author

**Vivek Tiwari**

B.Tech – Information Technology

📌 GitHub: [@Vivek9310](https://github.com/Vivek9310)

---

\<p align="center">
&#x20; \<b>⭐ If you like this project, consider giving it a star!\</b>
&#x20; \<br/>
&#x20; Made with ❤️ by Vivek Tiwari
\</p>
