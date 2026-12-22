# 🚌 Vahanas

> **A Smart Bus Tracking and Management System that enables real-time bus monitoring, route management, live location tracking, and intelligent transportation services for educational institutions and organizations.**

<p align="center">
  <img src="https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite" alt="Vite">
  <img src="https://img.shields.io/badge/Firebase-orange?style=for-the-badge&logo=firebase" alt="Firebase">
  <img src="https://img.shields.io/badge/Google_Maps-green?style=for-the-badge&logo=googlemaps" alt="Google Maps">
</p>

---

## 📖 Overview

Vahanas is a Smart Transportation platform designed to improve bus management through real-time location tracking, route visualization, and passenger information.

The platform provides an intuitive interface for administrators, drivers, and passengers, enabling better coordination and transparency in transportation operations.

Students and staff can access transportation information and monitor buses, while drivers can use their dedicated dashboard to interact with the platform.

---

## 📸 Application Screenshots

### 🏠 Home Page

<p align="center">
  <img src="https://raw.githubusercontent.com/rutujaaaa20/vahanas/main/Images/Home_page.jpeg" alt="Vahanas Home Page" width="600">
</p>

---

### 👥 Role Selection

<p align="center">
  <img src="https://raw.githubusercontent.com/rutujaaaa20/vahanas/main/Images/Role_Selection.jpeg" alt="Role Selection Page" width="600">
</p>

---

### 📝 Registration Page

<p align="center">
  <img src="https://raw.githubusercontent.com/rutujaaaa20/vahanas/main/Images/Register_page.jpeg" alt="Registration Page" width="600">
</p>

---

### 🚌 Driver Dashboard

<p align="center">
  <img src="https://raw.githubusercontent.com/rutujaaaa20/vahanas/main/Images/Driver_Dashboard.jpeg" alt="Driver Dashboard" width="600">
</p>

---

### 📍 Passenger Dashboard

<p align="center">
  <img src="https://raw.githubusercontent.com/rutujaaaa20/vahanas/main/Images/Passenger_Dashboard.jpeg" alt="Passenger Dashboard" width="600">
</p>

---

## ✨ Features

- 📍 **Live Bus Tracking** – Monitor bus locations through location tracking integration.
- 🗺️ **Route Visualization** – View bus routes and geographical information on maps.
- 👨‍🎓 **Student Bus Information** – Access relevant bus and transportation details.
- 🚌 **Bus Schedule Management** – Organize and manage transportation schedules.
- 📡 **GPS Integration** – Support location-based transportation services.
- 📊 **Admin Dashboard** – Interface for managing transportation operations.
- 🔔 **Notifications** – Transportation-related notifications.
- 📱 **Responsive Interface** – Accessible across different screen sizes.
- 👥 **Role-Based Access** – Dedicated interfaces for different user roles.

---

## 🏗️ System Architecture

Vahanas uses React and TypeScript for the frontend, Firebase for backend services and database management, and Google Maps for location-based functionality.

```text
                  Users
                    |
                    v
              React Frontend
                    |
                    v
               TypeScript
                    |
          +---------+---------+
          |                   |
          v                   v
       Firebase           Google Maps
          |                   |
     +----+----+              |
     |         |              |
     v         v              v
 Firestore  Authentication  Location
     |
     v
Transportation Data
```

---

## 🚀 Technology Stack

### Frontend

- **React 18** – Component-based user interface development.
- **TypeScript** – Type-safe JavaScript development.
- **Tailwind CSS** – Utility-first CSS framework.
- **Vite** – Frontend development and build tool.

### Backend and Database

- **Firebase** – Backend infrastructure and application services.
- **Cloud Firestore** – Database for application data.
- **Firebase Authentication** – User authentication and account management.

### APIs and Location Services

- **Google Maps API** – Map integration and route visualization.
- **Geolocation API** – Access geographical location information.

---

## 📂 Project Structure

```text
vahanas/
│
├── Images/
│   ├── Driver_Dashboard.jpeg
│   ├── Home_page.jpeg
│   ├── Passenger_Dashboard.jpeg
│   ├── Register_page.jpeg
│   └── Role_Selection.jpeg
│
├── frontend/
├── backend/
│
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/rutujaaaa20/vahanas.git
```

### 2. Navigate to the Project Directory

```bash
cd vahanas
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

> **Note:** Configure the required Firebase and Google Maps API credentials before using features that depend on these services. Run the npm commands from the directory containing the relevant `package.json`.

---

## 🔮 Future Enhancements

- 📱 Dedicated Driver Mobile Application.
- 📲 QR-Based Attendance Management.
- 👨‍👩‍👧 Parent Bus Tracking.
- 🤖 AI-Based Route Optimization.
- 🚨 Emergency Alert System.
- ⏱️ Intelligent ETA Prediction.
- ☁️ Enhanced Cloud Infrastructure.

---

## 🎯 Project Objective

The primary objective of Vahanas is to modernize institutional transportation by providing a centralized platform for bus tracking, route management, and passenger information.

By integrating modern web technologies with location-based services, Vahanas aims to improve transportation visibility, accessibility, and operational efficiency.

---

## ⭐ Support

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub!

<p align="center">
  <strong>Vahanas – Making Transportation Smarter, Safer, and More Connected. 🚌</strong>
</p>
