# 🎓 Student Attendance Tracking System

A modern **React + TypeScript + Vite** web application that allows teachers to manage classes, mark attendance, and generate student attendance reports.  
It uses **localStorage** for data persistence (no external database needed) and can be easily deployed to **Vercel** for public access.

---

## 🚀 Features

### 👩‍🏫 Teacher Module
- Register and log in securely (simple hashed passwords)
- Add, view, and delete classes
- Manage class settings such as expected lessons
- View class completion percentage and summary reports

### 🧑‍🎓 Student Management
- Add, edit, or remove students from a class
- View student details and attendance history
- Automatically calculates attendance percentage

### 🗓️ Attendance Management
- Mark attendance for all students (with lesson topic, date, and time)
- Automatically increments `lessonsHeld` and updates completion %
- Export class attendance records to **CSV**
- Print attendance reports directly from the browser

### 🧾 Reporting
- Class-wise and student-wise attendance summaries
- Printable reports with clean layout and print-optimized styles

---

## 🛠️ Tech Stack

| Layer | Technology |
|--------|-------------|
| Frontend | **React + TypeScript + Vite** |
| Styling | **Tailwind CSS** |
| Persistence | **localStorage (Mock Database)** |
| Unique IDs | **uuid** |
| Build Tool | **Vite** |
| Hosting | **Vercel** (recommended) |

---

## ⚙️ Installation & Running Locally

### 1️⃣ Clone or Download
If downloaded as ZIP, extract it to a folder, e.g.
