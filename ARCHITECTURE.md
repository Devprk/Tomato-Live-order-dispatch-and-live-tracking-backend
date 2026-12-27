1. Overview

Tomato Live is a food delivery order management and dispatch backend built using Node.js, Express.js, and MongoDB Atlas.

The system is designed to manage customer authentication, order creation, order retrieval, and reliable order processing.

The long-term objective is to develop a scalable backend architecture capable of supporting approximately 50,000 orders with reliable dispatch operations and real-time delivery tracking.

2. Technology Stack

Component                    Technology

Runtime                       Node.js

Backend Framework             Express.js

Database                      MongoDB Atlas

ODM                          Mongoose

Authentication                JWT

Password Hashing              bcryptjs

API Testing                    Postman

Development                    VS Code

Future Caching                  Redis

Future Real-Time Communication   WebSocket

3. High-Level Architecture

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

The application follows a modular, layered backend architecture.

4. Project Directory Structure

# Project File Structure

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

5. Architecture Layers

5.1 Route Layer

The route layer defines API endpoints and connects incoming HTTP requests to their respective controllers.

Responsibilities:

Define API endpoints.

Apply authentication middleware.

Forward requests to controllers.

5.2 Controller Layer

The controller layer handles application business logic.

Responsibilities:

Register and authenticate users.

Generate JWT tokens.

Create orders.

Retrieve order information.

Handle API responses and errors.

5.3 Middleware Layer

Authentication middleware protects private endpoints.

Responsibilities:

Extract JWT from request headers.

Verify token validity.

Identify the authenticated user.

Allow or reject protected requests.

5.4 Model Layer

Mongoose models define the structure of MongoDB documents.

Current models:

User

Order

5.5 Database Layer

MongoDB Atlas stores application data.

The database currently supports user and order persistence.

6. Authentication Flow

sequenceDiagram
    participant C as Customer
    participant API as Express API
    participant DB as MongoDB

    C->>API: POST /api/auth/register
    API->>API: Hash password
    API->>DB: Save user
    DB-->>API: User created
    API-->>C: Registration response

    C->>API: POST /api/auth/login
    API->>DB: Find user
    DB-->>API: User details
    API->>API: Verify password
    API->>API: Generate JWT
    API-->>C: JWT token

JWT authentication is used to secure private API endpoints.

Passwords are hashed using bcryptjs before being stored in MongoDB.

7. Order Creation Flow

sequenceDiagram
    participant C as Customer
    participant API as Express API
    participant M as Auth Middleware
    participant OC as Order Controller
    participant DB as MongoDB

    C->>API: POST /api/orders
    API->>M: Verify JWT
    M-->>API: Authenticated user
    API->>OC: Process order
    OC->>DB: Check idempotency key
    OC->>DB: Create order
    DB-->>OC: Order saved
    OC-->>C: Order response

The order creation flow uses authentication and an initial idempotency mechanism to help prevent duplicate order creation.

Further concurrency and retry testing is required.

8. Database Design

User Collection

Stores customer account information.

Field                                          Description

_id                                           Unique user identifier

name                                          Customer name

email                                         Customer email

password                                     Hashed password

createdAt                                    Account creation timestamp


Order Collection

Stores food delivery order information.

The exact fields depend on the current Order.js schema. The intended design includes:

Field                                            Description

_id                                               Unique order identifier

user                                              Reference to customer

status                                            Order processing status

items                                             Ordered products

totalAmount                                       Order amount

idempotencyKey                                    Duplicate-order prevention key

createdAt                                         Order creation timestamp

9. Idempotency Design

Idempotency helps ensure that repeated requests do not unintentionally create duplicate orders.

The initial implementation uses an idempotency key and duplicate-order lookup.

Expected behavior:

Customer submits an order with an idempotency key.

Backend checks whether the key has already been used.

If a matching order exists, the existing result can be returned.

Otherwise, the backend creates a new order.

Current status: Initial implementation completed. Atomic uniqueness, retry handling, and concurrency testing remain necessary for stronger guarantees.

10. Order State Machine (Planned)

A controlled order state machine will prevent invalid order status transitions.

Planned order lifecycle:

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

This is a proposed workflow and is not yet implemented.

11. Scalability Strategy

The architecture is designed to evolve as the order volume increases.

Planned improvements:

Database indexing: Improve order lookup performance.

Redis: Support caching and future real-time location updates.

WebSockets: Deliver live order and tracking updates.

Background jobs: Process dispatch operations asynchronously.

Horizontal scaling: Run multiple backend instances.

Monitoring: Track API performance, errors, and database activity.

12. Security Considerations

Password hashing using bcryptjs.

JWT-based authentication.

Protected API routes.

Environment variables for sensitive configuration.

Input validation and request error handling.

Database access controls.

13. Current Implementation Status

Component                                              Status

Node.js and Express setup                              Completed

MongoDB Atlas connection                               Completed

User registration                                     Completed

User login                                            Completed

JWT authentication                                    Completed

Protected user API                                    Completed

Order creation API                                    Implemented

Order retrieval API                                   Implemented

Initial idempotency                                  Partially completed

Order state machine                                   Pending

Payment verification                                    Pending

Automated dispatch                                    Pending

Redis integration                                     Pending

Live tracking                                          Pending

14. Future Development

The next development phases will focus on:

Strengthening idempotency with concurrency protection.

Implementing controlled order state transitions.

Adding payment verification.

Building automated order dispatch.

Integrating Redis where needed.

Implementing WebSocket-based live tracking.

Load testing and production deployment.

15. Overall system architecture
 # System Architecture Diagram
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

# Order Processing Flow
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

# Future live tracking architecture 

## Order Processing Flow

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


16. Conclusion

Tomato Live is being developed as a modular food delivery backend with a focus on reliable order processing, authentication, and scalable architecture.

The current implementation establishes the foundation for order management. Future development will extend this foundation with dispatch automation, payment verification, and real-time delivery tracking.

Author: Prashant Kumar

Project: Tomato Live
