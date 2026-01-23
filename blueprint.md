# Project Blueprint: Employee Management System

## Overview

This document outlines the architecture, features, and implementation plan for the Employee Management System. The application is designed to provide a seamless interface for both administrators and employees to manage various aspects of employment, including attendance, leave, and payroll.

## Implemented Features & Design

### Core Structure & Setup
*   **Project Initialization:** Set up with Vite and React.
*   **Routing:** Implemented using `react-router-dom` for navigation between the home page, admin login, and employee login.
*   **State Management:** Using React hooks (`useState`, `useEffect`) for local component state and passing state down as props for shared state.
*   **Styling:** A combination of global stylesheets and CSS Modules for component-specific styling.

### Authentication & Pages
*   **Home Page (`src/pages/Home.jsx`):**
    *   Serves as the main landing page.
    *   Provides clear navigation to "Admin Login" and "Employee Login".
    *   Styled with a modern, professional look using `src/styles/Home.css`.

*   **Admin Login (`src/pages/AdminLogin.jsx`):**
    *   A dedicated login page for administrators.
    *   Features a clean and focused form.
    *   Styled with `src/styles/AdminLogin.css`.

*   **Employee Login (`src/pages/EmployeeLogin.jsx`):**
    *   A dedicated login page for employees.
    *   Styled with a modern and visually appealing gradient background using `src/styles/EmployeeLogin.css`.

*   **Modal Component (`src/components/Modal.jsx`):**
    *   A reusable modal component for displaying forms and messages.
    *   Styled with `src/styles/Modal.css`.

### Employee Dashboard (`src/pages/EmployeeDashboard.jsx`)
*   **Dashboard Layout:**
    *   A full-height sidebar layout.
    *   The "Employee Details" section is on the left, serving as a static sidebar.
    *   The main content area on the right is scrollable and contains other dashboard widgets.
*   **Employee Details Card:**
    *   Displays the employee's name, email, and position.
    *   Styled with a clean hierarchy, where labels ("Name", "Email", etc.) appear above their respective values for clarity.
*   **Attendance Management:**
    *   Allows employees to "Clock In" and "Clock Out".
    *   Displays the last clock-in or clock-out time.
*   **Leave Management:**
    *   "Apply for Leave" button opens a modal.
    *   The modal contains a form with "Start Date", "End Date", and "Reason" fields for submitting leave requests. The calendar view has been removed for simplicity.

### Admin Dashboard (`src/pages/AdminDashboard.jsx`)
*   **Dashboard Structure:**
    *   Features a sidebar for navigation and a main content area.
    *   The sidebar allows switching between different admin sections (Dashboard, Employees, Leaves, Salary, Settings).
*   **Admin Sections:**
    *   **Dashboard View:**
        *   Created an `AdminHome.jsx` component.
        *   Displays key metrics like "Total Employees," "Pending Leaves," etc.
        *   Created `src/styles/admin/AdminHome.css` for styling.
    *   **Employees Section:**
        *   Created an `Employees.jsx` component.
        *   Implemented a table to display a list of employees.
        *   Added "Edit" and "Delete" buttons.
        *   Created `src/styles/admin/Employees.css` for styling.
    *   **Leaves Section:**
        *   Created a `Leaves.jsx` component.
        *   Implemented a table to display leave requests with placeholder data.
        *   Added "Approve" and "Reject" buttons.
        *   Created `src/styles/admin/Leaves.css` for styling.
    *   **Salary Section:**
        *   Created a `Salary.jsx` component.
        *   Implemented a table to display employee salaries with placeholder data.
        *   Added an "Edit" button.
        *   Created `src/styles/admin/Salary.css` for styling.
    *   **Settings Section:**
        *   Created a `Settings.jsx` component.
        *   Implemented a form for updating company settings.
        *   Created `src/styles/admin/Settings.css` for styling.
