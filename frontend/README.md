# 🚆 RailOps — Railway Reservation & Management System

RailOps is a full-stack Railway Reservation and Management System built using React, Node.js, Express, and MySQL.

The project focuses heavily on DBMS concepts such as:

* relational schema design
* stored procedures
* triggers
* views
* transactions
* multi-table joins
* waitlist handling
* booking lifecycle management

This project simulates a realistic railway reservation workflow including train search, seat booking, PNR generation, fare calculation, waitlist management, booking cancellation, and admin train management.

---

# 📌 Features

## 👤 User Features

### 🔐 Authentication

* User registration
* User login
* Role-based access (Passenger / Admin)

### 🚆 Train Search

* Search trains using:

  * source station
  * destination station
  * class
  * journey date

### 🛤️ Route Tracking

* View complete train route
* Display stations in correct order
* View arrival/departure information

### 🎟️ Ticket Booking

* Book tickets for multiple passengers
* Dynamic seat allocation
* Automatic PNR generation
* Automatic fare calculation
* Seat availability validation
* Dynamic Waitlist allocation and automatic status promotion

### 📄 PNR Status

* Search booking using PNR number
* View:

  * booking status
  * passenger details
  * seat information
  * journey details

### 📜 My Bookings

* View complete booking history
* Track booking statuses
* Cancel tickets

### ❌ Cancellation

* Cancel confirmed bookings
* Automatic seat release
* Trigger-based waitlist promotion

---

# 👑 Admin Features

## 🚆 Train Management

Admin users can:

* Add new trains
* Edit train details
* Suspend trains(dummy)

## 📊 Dashboard

* Manage trains
* Monitor train information
* View train statuses

---

# 🧠 DBMS Concepts Used

This project was specifically designed to demonstrate advanced DBMS concepts.

## ✅ Normalization

The database schema is normalized into multiple related tables:

* trains
* stations
* routes
* coaches
* seats
* users
* bookings
* passengers
* fares
* waitlist
* cancellations

---

## ✅ Foreign Keys

Relationships between entities are maintained using foreign key constraints.

Example:

* bookings → users
* bookings → trains
* passengers → bookings
* seats → coaches

---

## ✅ Transactions

Ticket booking uses database transactions to ensure:

* seat consistency
* atomic booking operations
* rollback on failure

---

## ✅ Stored Procedures

A stored procedure handles:

* booking workflow
* seat allocation
* PNR generation
* waitlist insertion
* fare calculation

---

## ✅ Triggers

A trigger automatically:

* releases seats after cancellation
* promotes waitlisted passengers

---

## ✅ Views

A database view is used to:

* display train seat availability efficiently
* reduce repeated query complexity

---

## ✅ Multi-table Joins

Complex JOIN queries are used for:

* train search
* booking history
* PNR status
* route tracking

---

# 🏗️ Tech Stack

## Frontend

* React
* React Router
* Tailwind CSS
* Axios
* Lucide React

## Backend

* Node.js
* Express.js
* MySQL2
* JWT Authentication
* bcrypt

## Database

* MySQL

---

# 📂 Project Structure

```plaintext
RailOps/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── context/
│   │   └── routes/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── controllers/
│   │   └── utils/
│
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   ├── procedures.sql
│   ├── triggers.sql
│   └── views.sql
│
└── README.md
```

---

# 🗄️ Database Schema Overview

## 🚉 stations

Stores railway station information.

## 🚆 trains

Stores train details.

## 🛤️ routes

Defines train route sequence and station mapping.

## 🚃 coaches

Stores train coach information.

## 💺 seats

Stores seat-level information and availability.

## 👤 users

Stores authentication and user role data.

## 🎟️ bookings

Stores booking transactions.

## 🧍 passengers

Stores passenger-specific details.

## 💰 fares

Stores fare calculation rules.

## ⏳ waitlist

Stores waitlisted bookings.

## ❌ cancellations

Stores cancellation history.

---

# ⚡ Booking Workflow

```plaintext
Search Train
    ↓
Select Train
    ↓
Choose Class
    ↓
Enter Passenger Details
    ↓
Fare Calculation
    ↓
Seat Allocation
    ↓
PNR Generation
    ↓
Booking Confirmation
```

---

# ⚡ Waitlist Workflow

```plaintext
Seat Unavailable
    ↓
Passenger Added To Waitlist
    ↓
Existing Booking Cancelled
    ↓
Trigger Releases Seat
    ↓
Waitlisted Passenger Promoted
```

---

# 🔌 API Endpoints

## 🔐 Authentication

### Register

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

---

## 🚆 Train APIs

### Get All Trains

```http
GET /api/trains/all
```

### Search Trains

```http
GET /api/trains/search
```

### Get Train Route

```http
GET /api/routes/:trainId
```

---

## 🎟️ Booking APIs

### Book Ticket

```http
POST /api/bookings
```

### Cancel Booking

```http
PUT /api/bookings/cancel/:bookingId
```

### Get Booking History

```http
GET /api/bookings/user/:userId
```

### PNR Status

```http
GET /api/bookings/pnr/:pnr
```

---

## 👑 Admin APIs

### Add Train

```http
POST /api/admin/trains
```

### Edit Train

```http
PUT /api/admin/trains/:id
```

### Suspend Train

```http
PUT /api/admin/trains/suspend/:id
```

---

# 🚀 Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone <your-repository-url>
cd RailOps
```

---

## 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=RailOps
JWT_SECRET=your_secret
PORT=5001
```

Start backend:

```bash
npm start
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 4️⃣ Database Setup

Open MySQL terminal:

```sql
CREATE DATABASE RailOps;
USE RailOps;
```

Run:

```sql
SOURCE schema.sql;
SOURCE seed.sql;
SOURCE procedures.sql;
SOURCE triggers.sql;
SOURCE views.sql;
```

---

# 📷 Screenshots

Add screenshots here:

* Home Page
* Search Results
* Booking Page
* PNR Status
* My Bookings
* Admin Dashboard

---

# 🧪 Sample Test Flow

## Train Search

```plaintext
From: MMCT
To: NDLS
Class: 2A
```

---

## Waitlist Testing

1. Limit available seats
2. Book first ticket → CNF
3. Book second ticket → WL
4. Cancel first ticket
5. Trigger promotes second booking

---

# 📈 Future Improvements

* Live train tracking
* Payment gateway integration
* Email/SMS notifications
* AI-based demand prediction
* Dynamic pricing
* QR-based tickets
* Real-time seat charts
* Passenger analytics dashboard

---

# 🎯 Learning Outcomes

This project helped in understanding:

* full-stack application architecture
* relational database modeling
* advanced SQL concepts
* transactional systems
* backend API development
* authentication systems
* real-world workflow design

---

# 👨‍💻 Author

Nihir

Computer Science Engineering Student

---

# ⭐ Acknowledgements

Inspired by real-world railway reservation systems and designed as a DBMS-focused full-stack project.
