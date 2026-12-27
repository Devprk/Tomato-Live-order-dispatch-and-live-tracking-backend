Tomato Live – Order Dispatch & Live Tracking Backend

Tomato Live is a backend application designed to manage food delivery orders, authentication, and order dispatch operations. The project is built using Node.js, Express.js, and MongoDB Atlas, with an architecture designed to support scalable order management and future live delivery tracking.

Project Overview

The goal of Tomato Live is to build a reliable backend system that handles customer authentication, order creation, order retrieval, and duplicate-order prevention.

The system is designed with future enhancements such as automated dispatch, controlled order status transitions, and live delivery tracking.

Tech Stack

Runtime: Node.js

Backend Framework: Express.js

Database: MongoDB Atlas

ODM: Mongoose

Authentication: JWT (JSON Web Token)

Password Security: bcryptjs

API Testing: Postman

Development Environment: Visual Studio Code

✨ Implemented Features

User registration.

User login with JWT authentication.

Password hashing using bcryptjs.

Protected API routes.

Retrieve authenticated user profile.

Create food delivery orders.

Retrieve orders.

Initial idempotency implementation to help prevent duplicate order creation.

📁 Project Structure

tomato-live/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── order.controller.js
│   │
│   ├── middleware/
│   │   └── auth.middleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Order.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── order.routes.js
│   │
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
├── README.md
└── ARCHITECTURE.md

The structure may evolve as development continues.

⚙️ Installation and Setup

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd tomato-live

2. Install dependencies

npm install

3. Configure environment variables

Create a .env file in the root directory:

PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key

Never commit your actual .env file or expose database credentials.

4. Start the server

npm run dev

The backend will run at:

http://localhost:5000  or https://tomato-live-order-dispatch-and-live-wado.onrender.com/

🔌 API Endpoints

Authentication APIs                   |                    Method Endpoint                     |               Description

POST                                   |                   /api/auth/register                   |              Register a user

POST                                 |                 /api/auth/login                         |                  Login user

GET                                  |                  /api/auth/me                           |                 Get authenticated user


Order APIs

Method       |   Endpoint  | Description

POST    |  /api/orders     |Create an order

GET      |/api/orders/:id  |Retrieve an order

Protected endpoints require a valid JWT access token.

Authorization: Bearer YOUR_JWT_TOKEN

Check the current route implementation for exact request and response formats.

🔄 Development Roadmap

MongoDB Atlas connection

User registration and login

JWT authentication

Protected routes

Initial order creation and retrieval

Initial idempotency implementation

Comprehensive idempotency and concurrency testing

Order state machine

Controlled order status transitions

Payment verification

Automated order dispatch

Redis-based real-time tracking

WebSocket-based live location updates

Production deployment and monitoring

 Architecture

The project follows a modular backend architecture:

Routes: Define API endpoints.

Controllers: Handle application logic.

Models: Define MongoDB schemas.

Middleware: Handle authentication and request protection.

Config: Manage database connectivity.

For more details, see ARCHITECTURE.md.

🎯 Project Objective

The objective is to develop a scalable backend capable of supporting high-volume food delivery operations, reliable order processing, and real-time delivery tracking.

The architecture is intended to evolve toward handling approximately 50,000 orders, with appropriate performance testing and infrastructure improvements.

👨‍💻 Author

Prashant Kumar

B.Tech – Computer Science & Information Technology

GitHub: Add Your GitHub Profile Link

Project: Tomato Live
Status: Under Active Development
