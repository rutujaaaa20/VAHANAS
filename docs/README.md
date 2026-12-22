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
  <img src="Images/Home_page.jpeg" alt="Vahanas Home Page" width="90%">
</p>

---

### 👥 Role Selection

<p align="center">
  <img src="Images/Role_Selection.jpeg" alt="Role Selection Page" width="90%">
</p>

---

### 📝 Registration Page

<p align="center">
  <img src="Images/Register_page.jpeg" alt="Registration Page" width="90%">
</p>

---

### 🚌 Driver Dashboard

<p align="center">
  <img src="Images/Driver_Dashboard.jpeg" alt="Driver Dashboard" width="90%">
</p>

---

### 📍 Passenger Dashboard

<p align="center">
  <img src="Images/Passenger_Dashboard.jpeg" alt="Passenger Dashboard" width="90%">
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
