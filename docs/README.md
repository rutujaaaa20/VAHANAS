# 🚌 Vahanas

\<p align="center">   \<strong>A Smart Bus Tracking and Management System\</strong>   \<br>   Real-time bus monitoring, live location tracking, route visualization, and intelligent transportation management for educational institutions and organizations. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react](https://img.shields.io/badge/React-18-blue?style=for-the-badge\&logo=react)" alt="React">   \<img src="[https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript](https://img.shields.io/badge/TypeScript-blue?style=for-the-badge\&logo=typescript)" alt="TypeScript">   \<img src="[https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge\&logo=tailwindcss)" alt="Tailwind CSS">   \<img src="[https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge\&logo=vite)" alt="Vite">   \<img src="[https://img.shields.io/badge/Firebase-orange?style=for-the-badge&logo=firebase](https://img.shields.io/badge/Firebase-orange?style=for-the-badge\&logo=firebase)" alt="Firebase">   \<img src="[https://img.shields.io/badge/Google_Maps-green?style=for-the-badge&logo=googlemaps](https://img.shields.io/badge/Google_Maps-green?style=for-the-badge\&logo=googlemaps)" alt="Google Maps"> \</p>

---

## 📖 Overview

**Vahanas** is a Smart Transportation platform designed to simplify and improve bus management through real-time location tracking, route visualization, and passenger information services.

The platform provides an intuitive interface for administrators, drivers, and passengers, enabling better coordination and transparency in transportation operations.

Students and staff can monitor bus locations and access relevant transportation information, while drivers can interact with their dedicated dashboard.

Vahanas aims to make institutional transportation more accessible, organized, and efficient.

---

## 📸 Application Screenshots

### 🏠 Home Page

The landing page introduces the Vahanas platform and provides access to its transportation services.

\<p align="center">
&#x20; \<img src="Images/Home_page.jpeg" alt="Vahanas Home Page" width="100%">
\</p>

---

### 👥 Role Selection

Users can select their respective roles to access the appropriate platform interface.

\<p align="center">
&#x20; \<img src="Images/Role_Selection.jpeg" alt="Role Selection Page" width="100%">
\</p>

---

### 📝 Registration Page

The registration interface allows new users to register and access the platform.

\<p align="center">
&#x20; \<img src="Images/Register_page.jpeg" alt="Registration Page" width="100%">
\</p>

---

### 🚌 Driver Dashboard

The driver dashboard provides a dedicated interface for drivers to access their transportation-related functionalities.

\<p align="center">
&#x20; \<img src="Images/Driver_Dashboard.jpeg" alt="Driver Dashboard" width="100%">
\</p>

---

### 📍 Passenger Dashboard

The passenger dashboard provides access to bus-related information and transportation services.

\<p align="center">
&#x20; \<img src="Images/Passenger_Dashboard.jpeg" alt="Passenger Dashboard" width="100%">
\</p>

---

## ✨ Key Features

- 📍 **Live Bus Tracking** – Monitor bus locations through location tracking integration.
- 🗺️ **Route Visualization** – View bus routes and geographical information on maps.
- 👨‍🎓 **Student Bus Information** – Access relevant bus and transportation details.
- 🚌 **Bus Schedule Management** – Organize and manage transportation schedules.
- 📡 **GPS Integration** – Support location-based transportation services.
- 📊 **Admin Dashboard** – Provide an interface for managing transportation operations.
- 🔔 **Notifications** – Support transportation-related notifications.
- 📱 **Responsive Interface** – Access the platform across different screen sizes.
- 👥 **Role-Based Access** – Separate interfaces for different user roles.

---

## 🏗️ System Architecture

Vahanas follows a modern web application architecture with React handling the user interface and Firebase providing backend services.

```text
                User
                  │
                  ▼
          React Frontend
                  │
                  ▼
           TypeScript
                  │
          ┌───────┴────────┐
          │                │
          ▼                ▼
      Firebase         Google Maps
          │                │
    ┌─────┴─────┐          │
    │           │          │
    ▼           ▼          ▼
Firestore   Authentication  Location
    │
    ▼
Transportation Data
```

---

## 🚀 Technology Stack

### Frontend

- **React 18** – Component-based user interface development.
- **TypeScript** – Type-safe JavaScript development.
- **Tailwind CSS** – Utility-first styling framework.
- **Vite** – Fast frontend development and build tool.

### Backend and Database

- **Firebase** – Backend infrastructure and application services.
- **Cloud Firestore** – Database for storing application data.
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
│   ├── Home_page.jpeg
│   ├── Register_page.jpeg
│   ├── Role_Selection.jpeg
│   ├── Driver_Dashboard.jpeg
│   └── Passenger_Dashboard.jpeg
│
├── frontend/
│
├── backend/
│
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have the following installed:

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

> **Note:** Configure the required Firebase and Google Maps credentials before running features that depend on these services. The installation commands assume the root directory contains the relevant `package.json`.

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

If you find this project interesting or useful, consider giving the repository a ⭐ on GitHub!

---

\<p align="center">
&#x20; \<strong>Vahanas – Making Transportation Smarter, Safer, and More Connected. 🚌\</strong>
\</p>
