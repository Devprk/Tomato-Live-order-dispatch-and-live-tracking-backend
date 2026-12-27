# 🍅 Tomato Live – Food Delivery Order Management Backend

Tomato Live is a food delivery order management and dispatch backend built using **Node.js, Express.js, and MongoDB Atlas**.

The system is designed to manage customer authentication, order creation, order retrieval, and reliable order processing.

The long-term objective is to develop a scalable backend architecture capable of supporting approximately **50,000 orders**, with reliable dispatch operations and real-time delivery tracking.

---

## 1. 🚀 Technology Stack

| Component | Technology |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT |
| Password Hashing | bcryptjs |
| API Testing | Postman |
| Development | VS Code |
| Future Caching | Redis |
| Future Real-Time Communication | WebSocket |

---

## 2. 🏗️ High-Level Architecture

```mermaid
flowchart TD
    A[Customer / Client] --> B[Express.js API]
    B --> C[Authentication Middleware]
    C --> D[Route Layer]
    D --> E[Controller Layer]
    E --> F[Model Layer]
    F --> G[(MongoDB Atlas)]

    E --> H[Order Management]
    H --> G

    H -. Future .-> I[Dispatch Service]
    I -. Future .-> J[Redis]
    J -. Future .-> K[WebSocket]
    K -. Future .-> A
```

The application follows a modular, layered backend architecture.

---

## 3. 📁 Project Directory Structure

```text
tomato-live/
│
├── src/
│   │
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
├── package-lock.json
│
├── README.md
└── ARCHITECTURE.md
```

---

## 4. ⚙️ Architecture Layers

### 4.1 Route Layer

The route layer defines API endpoints and connects incoming HTTP requests to their respective controllers.

**Responsibilities:**
- Define API endpoints.
- Apply authentication middleware.
- Forward requests to controllers.

### 4.2 Controller Layer

The controller layer handles application business logic.

**Responsibilities:**
- Register and authenticate users.
- Generate JWT tokens.
- Create orders.
- Retrieve order information.
- Handle API responses and errors.

### 4.3 Middleware Layer

Authentication middleware protects private endpoints.

**Responsibilities:**
- Extract JWT from request headers.
- Verify token validity.
- Identify the authenticated user.
- Allow or reject protected requests.

### 4.4 Model Layer

Mongoose models define the structure of MongoDB documents.

**Current Models:**
- User
- Order

### 4.5 Database Layer

MongoDB Atlas stores application data.

The database currently supports user and order persistence.

---

## 5. 🔐 Authentication Flow

```mermaid
sequenceDiagram
    participant C as Customer
    participant API as Express API
    participant DB as MongoDB

    C->>API: POST /api/auth/register
    API->>API: Hash Password
    API->>DB: Save User
    DB-->>API: User Created
    API-->>C: Registration Response

    C->>API: POST /api/auth/login
    API->>DB: Find User
    DB-->>API: User Details
    API->>API: Verify Password
    API->>API: Generate JWT
    API-->>C: JWT Token
```

JWT authentication is used to secure private API endpoints.

Passwords are hashed using bcryptjs before being stored in MongoDB.

---

## 6. 📦 Order Creation Flow

```mermaid
sequenceDiagram
    participant C as Customer
    participant API as Express API
    participant M as Auth Middleware
    participant OC as Order Controller
    participant DB as MongoDB

    C->>API: POST /api/orders
    API->>M: Verify JWT
    M-->>API: Authenticated User
    API->>OC: Process Order
    OC->>DB: Check Idempotency Key
    OC->>DB: Create Order
    DB-->>OC: Order Saved
    OC-->>C: Order Response
```

The order creation flow uses authentication and an initial idempotency mechanism to help prevent duplicate order creation.

Further concurrency and retry testing is required.

---

## 7. 🗄️ Database Design

### 7.1 User Collection

Stores customer account information.

| Field | Description |
|---|---|
| `_id` | Unique user identifier |
| `name` | Customer name |
| `email` | Customer email |
| `password` | Hashed password |
| `createdAt` | Account creation timestamp |

### 7.2 Order Collection

Stores food delivery order information.

The exact fields depend on the current `Order.js` schema. The intended design includes:

| Field | Description |
|---|---|
| `_id` | Unique order identifier |
| `user` | Reference to customer |
| `status` | Order processing status |
| `items` | Ordered products |
| `totalAmount` | Order amount |
| `idempotencyKey` | Duplicate-order prevention key |
| `createdAt` | Order creation timestamp |

---

## 8. 🔁 Idempotency Design

Idempotency helps ensure that repeated requests do not unintentionally create duplicate orders.

### Expected Workflow

1. Customer submits an order with an idempotency key.
2. Backend checks whether the key has already been used.
3. If a matching order exists, the existing result can be returned.
4. Otherwise, the backend creates a new order.

**Current Status:** Initial implementation completed.

Atomic uniqueness, retry handling, and concurrency testing remain necessary for stronger guarantees.

---

## 9. 🔄 Order State Machine (Planned)

A controlled order state machine will prevent invalid order status transitions.

### Planned Order Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Confirmed
    Confirmed --> Preparing
    Preparing --> Ready
    Ready --> Assigned
    Assigned --> PickedUp
    PickedUp --> Delivered

    Pending --> Cancelled
    Confirmed --> Cancelled
```

This is a proposed workflow and is not yet implemented.

---

## 10. 📈 Scalability Strategy

The architecture is designed to evolve as the order volume increases.

| Improvement | Purpose |
|---|---|
| Database Indexing | Improve order lookup performance |
| Redis | Support caching and future real-time location updates |
| WebSockets | Deliver live order and tracking updates |
| Background Jobs | Process dispatch operations asynchronously |
| Horizontal Scaling | Run multiple backend instances |
| Monitoring | Track API performance, errors, and database activity |

---

## 11. 🛡️ Security Considerations

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.
- Environment variables for sensitive configuration.
- Input validation and request error handling.
- Database access controls.

---

## 12. 📊 Current Implementation Status

| Component | Status |
|---|---|
| Node.js and Express Setup | ✅ Completed |
| MongoDB Atlas Connection | ✅ Completed |
| User Registration | ✅ Completed |
| User Login | ✅ Completed |
| JWT Authentication | ✅ Completed |
| Protected User API | ✅ Completed |
| Order Creation API | ✅ Implemented |
| Order Retrieval API | ✅ Implemented |
| Initial Idempotency | 🟡 Partially Completed |
| Order State Machine | ⏳ Pending |
| Payment Verification | ⏳ Pending |
| Automated Dispatch | ⏳ Pending |
| Redis Integration | ⏳ Pending |
| Live Tracking | ⏳ Pending |

---

## 13. 🔮 Future Development

The next development phases will focus on:

1. Strengthening idempotency with concurrency protection.
2. Implementing controlled order state transitions.
3. Adding payment verification.
4. Building automated order dispatch.
5. Integrating Redis where needed.
6. Implementing WebSocket-based live tracking.
7. Load testing and production deployment.

---

## 14. 🌐 Overall System Architecture

```mermaid
flowchart TD
    A[Customer / Postman] --> B[Express.js API]

    B --> C[Authentication Middleware]

    C --> D[Auth Routes]
    C --> E[Order Routes]

    D --> F[Auth Controller]
    E --> G[Order Controller]

    F --> H[User Model]
    G --> I[Order Model]

    H --> J[(MongoDB Atlas)]
    I --> J
```

---

## 15. 🛒 Order Processing Flow

```mermaid
flowchart TD
    A[Customer] --> B[Send Order Request]
    B --> C[Express.js Order API]
    C --> D[JWT Authentication]
    D --> E{Authenticated?}

    E -->|No| F[Return 401 Unauthorized]
    E -->|Yes| G[Order Controller]

    G --> H[Check Idempotency Key]
    H --> I{Duplicate Order?}

    I -->|Yes| J[Return Existing Order]
    I -->|No| K[Validate Order Data]

    K --> L{Valid Order?}
    L -->|No| M[Return Error Response]
    L -->|Yes| N[Save Order in MongoDB]

    N --> O[Return Order Response]
    O --> P[Customer Receives Order Details]
```

---

## 16. 📍 Future Live Tracking Architecture

```mermaid
flowchart TD
    A[Customer] --> B[Send Order Request]
    B --> C[Express.js Order API]
    C --> D[JWT Authentication]
    D --> E{Authenticated?}

    E -->|No| F[Return 401 Unauthorized]
    E -->|Yes| G[Order Controller]

    G --> H[Check Idempotency Key]
    H --> I{Duplicate Order?}

    I -->|Yes| J[Return Existing Order]
    I -->|No| K[Validate Order Data]

    K --> L{Valid Order?}
    L -->|No| M[Return Error Response]
    L -->|Yes| N[Save Order in MongoDB]

    N --> O[Return Order Response]
    O --> P[Customer Receives Order Details]
```

---

## 17. 🎯 Conclusion

Tomato Live is being developed as a modular food delivery backend with a focus on reliable order processing, authentication, and scalable architecture.

The current implementation establishes the foundation for order management. Future development will extend this foundation with dispatch automation, payment verification, and real-time delivery tracking.

---

**Author:** Prashant Kumar

**Project:** Tomato Live

**Technology Stack:** Node.js | Express.js | MongoDB Atlas | Mongoose | JWT

⭐ If you find this project interesting, consider giving it a star!
