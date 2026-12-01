# 🏡 Airbnb – Full Stack Property Rental Platform

\<p align="center">   \<b>A Modern Airbnb-Inspired Full Stack Web Application\</b>   \<br/>   Explore. Book. Stay. Review. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" />   \<img src="[https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge\&logo=node.js\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Express.js-Framework-black?style=for-the-badge&logo=express](https://img.shields.io/badge/Express.js-Framework-black?style=for-the-badge\&logo=express)" />   \<img src="[https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)" /> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Auth-JWT-orange?style=flat-square](https://img.shields.io/badge/Auth-JWT-orange?style=flat-square)" />   \<img src="[https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=flat-square&logo=tailwindcss](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=flat-square\&logo=tailwindcss)" />   \<img src="[https://img.shields.io/badge/Booking-Enabled-success?style=flat-square](https://img.shields.io/badge/Booking-Enabled-success?style=flat-square)" />   \<img src="[https://img.shields.io/badge/Ratings-Enabled-yellow?style=flat-square](https://img.shields.io/badge/Ratings-Enabled-yellow?style=flat-square)" /> \</p>

---

## 🌟 About The Project

Airbnb is a full-stack property rental platform inspired by Airbnb, designed to provide users with a seamless experience of discovering properties, booking stays, and sharing their experiences through ratings and reviews.

Users can create accounts, explore property listings, manage their own properties, make bookings, and review their experiences.

Built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**, this application demonstrates real-world full-stack development, secure authentication, RESTful APIs, database management, property booking workflows, and cloud-based image storage.

## ✨ Key Features

### 🔐 Authentication & Security

- Secure User Signup and Login.
- JWT-based Authentication and Authorization.
- Password Hashing using bcryptjs.
- Protected Routes and User Access Control.
- HTTP-only Cookie-based Token Storage.

### 🏠 Property Management

- Create and Publish Property Listings.
- Browse and Explore Available Properties.
- Search Properties.
- Update Existing Property Details.
- Delete Property Listings.
- Upload and Manage Property Images using Cloudinary.

### 📅 Booking & Reservations

- Book Available Properties.
- Manage Property Reservations.
- Booking-related User Functionality.
- Store and Manage Booking Information.

### ⭐ Ratings & Reviews

- Submit Ratings for Properties.
- Share Reviews and Feedback.
- Display Property Ratings and Reviews.
- Help Users make better booking decisions.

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
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Vivek9310/Airbnb.git
cd Airbnb
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd Airbnb/frontend
npm install
npm run dev
```

The application will be available on your local Vite development server.

## 🔐 Authentication Workflow

1. Users register using their account details.
2. Passwords are securely hashed using bcryptjs.
3. During login, user credentials are validated.
4. A JWT token is generated after successful authentication.
5. The token is stored in an HTTP-only cookie.
6. Protected routes verify the user's authentication before granting access.

## 📸 Application Screenshots

Add screenshots of your actual application here to showcase its interface.

```markdown
![Home Page](screenshots/home.png)
![Property Listings](screenshots/listings.png)
![Booking Page](screenshots/booking.png)
![Reviews and Ratings](screenshots/reviews.png)
```

## 🎯 Key Learning Outcomes

- Developed a complete full-stack MERN application.
- Implemented secure authentication and authorization.
- Built RESTful APIs using Node.js and Express.js.
- Designed and managed MongoDB schemas using Mongoose.
- Implemented property listing and booking workflows.
- Integrated ratings and review functionality.
- Implemented image uploads using Cloudinary.
- Developed reusable React components and frontend functionality.
- Integrated frontend and backend through REST APIs.

## 🚀 Future Enhancements

- Online Payment Gateway Integration.
- Interactive Maps and Location-based Property Discovery.
- Advanced Property Filtering and Sorting.
- Improved Booking Notifications.

## 👨‍💻 Author

**Vivek Tiwari**

B.Tech – Information Technology

- GitHub: [@Vivek9310](https://github.com/Vivek9310)

---

\<p align="center">
&#x20; \<b>⭐ If you like this project, consider giving it a star!\</b>
&#x20; \<br/>
&#x20; Built with ❤️ by Vivek Tiwari
\</p>
