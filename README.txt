ORMINONE SUPER ADMIN — HTML-FIRST MULTI-PAGE PROTOTYPE

HOW TO RUN
1. Extract the ZIP folder.
2. Open index.html in Chrome, Edge or Firefox.
3. Choose any module from the sidebar. Every module opens as its own HTML file.

HTML-FIRST STRUCTURE
- index.html: Dashboard with complete dashboard markup in HTML.
- employees.html, attendance.html, leave.html, payroll.html, etc.: each page contains its own complete module markup, including KPI cards, filters, forms, tabs and tables where applicable.
- assets/css/styles.css: shared visual design.
- assets/js/app.js: interactions such as tab switching, search/filter behavior, modal details, demo actions and dynamic updates.

IMPORTANT
- The initial visible page content is present directly in the corresponding HTML file; it is not injected on initial load by JavaScript.
- JavaScript is retained for interactive controls and for refreshing content after user actions.
- This is a front-end demonstration with sample data; it is not connected to a production database or APIs.
- The sidebar links are normal HTML links, matching the SIMS reference pattern.




# OmniOne admin and employee Prototype

## Main requirement addressed
Each screen is a real, readable HTML document formatted line-by-line in the style of the supplied School Management Dashboard sample. The page structure, sidebar, navigation, cards, tables, sample rows and modal markup are present directly in each HTML file.

## Folder structure
- `index.html` – complete Admin Dashboard entry page.
- `admin/` – separate HTML pages for Dashboard, HR Management, Attendance, Leave, Payroll, Expenses, Recruitment, Task Management, Inventory, Approvals and other Admin modules.
- `employee/` – separate HTML pages for Employee Dashboard, My Attendance, My Leave, My Tasks, My Expenses, My Payroll and other Employee screens.
- `css/style.css` – original prototype CSS extracted from the supplied OmniOne HTML.
- `css/page-layout.css` – additional layout rules for the readable multi-page HTML pages.
- `js/` – shared page interactions and small page-specific JavaScript files.

## Run
1. Extract the ZIP.
2. Open `index.html` in Chrome, or open `admin/dashboard.html`.
3. Use the sidebar links to navigate to the separate module HTML files.
4. Use the Employee Portal link to open Employee pages.

## Important
This is a front-end prototype. Sample data is embedded directly in the HTML tables. Search, status filtering, View and demo Edit/Add modal interactions use JavaScript. Real login, database persistence, biometric device integration, payroll processing and actual approval transactions require backend/API integration.


## Employee View Details update
The Admin > HR Management > View action now opens a full employee profile template authored in `admin/employees.html`. Each employee has a separate semantic HTML `<template>` containing personal/contact, employment, compensation/statutory, attendance/leave/assets, and activity-history sections. `js/admin-page.js` only selects and displays the matching template. Styling is in `css/page-layout.css`.


## Module-wise View Details Update

All Admin and Employee module pages now use a shared rich View Details presentation. Click View in a module table to open a detailed panel with module-specific sections, field groups, activity history and the original list-row values. The detail templates are in `js/module-details.js`; their presentation is in `css/detail-view.css`. The page structure, navigation, tables and sample rows remain authored in the individual HTML files.

The detail-only values are illustrative demo data for prototype review and must be replaced with API/database values when integrating a backend.