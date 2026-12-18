# OrminOne Enterprise Prototype
Open `index.html` in a browser after extracting the ZIP.

## Structure
- `index.html`: role selection
- `super-admin.html`: platform and tenant setup
- `admin.html`: organization profile and setup
- `employee.html`: employee workspace
- `modules/`: separate HTML page for each module/setup panel
- `assets/css/styles.css`: shared CSS
- `assets/js/app.js`: small shared JavaScript for local demo forms/tables

## Setup workflow
1. Super Admin configures platform and industries.
2. Register and verify tenant; assign subscription.
3. Tenant Admin creates organization.
4. Create Organization Admin account.
5. Create branches and assign branch managers.
6. Create departments and designations.
7. Activate only subscribed modules.
8. Create users and assign roles/permissions.
9. Configure attendance, leave, shifts, payroll and approval rules.
10. Start daily HRMS, ERP and Operations workflows.

## Limitations
This is a front-end prototype with browser-local demo data, not production software. Authentication, server-side tenant isolation, payment, biometric/face recognition, GPS/geofencing, payroll engine, messaging and real approval integrations require backend services and APIs.
