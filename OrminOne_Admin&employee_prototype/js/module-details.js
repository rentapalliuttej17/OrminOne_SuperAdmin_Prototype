/* OmniOne rich module-wise View Details
   Page structure remains in HTML. This file only builds the detail presentation
   when a user clicks a View action. All values are illustrative prototype data. */
(function () {
    "use strict";

    const MODULES = {
        attendance: {
            title: "Attendance Record",
            sections: ["Employee & Shift Information", "Punch & Attendance Details", "Monthly Attendance Summary", "Review & Payroll Notes"],
            fields: [
                ["Attendance ID", "Employee ID", "Department", "Designation", "Reporting Manager", "Assigned Shift", "Work Location"],
                ["Attendance Date", "Check-in Time", "Check-out Time", "Break Duration", "Total Working Hours", "Overtime", "Attendance Source", "Geo-location / Device"],
                ["Working Days", "Present Days", "Late Arrivals", "Early Leaves", "Absent Days", "Paid Leave", "Unpaid Leave", "Attendance Percentage"],
                ["Late Threshold", "Regularization Status", "Reviewed By", "Payroll Handoff", "Remarks"]
            ],
            defaults: ["EMP-001", "Engineering", "Product Designer", "Arjun Reddy", "General · 09:00 AM–06:00 PM", "Vijayawada – Head Office", "12 Nov 2026", "09:12 AM", "06:08 PM", "60 minutes", "8h 56m", "0h 30m", "Biometric device", "Head Office · Device BIO-01", "22", "20", "1", "0", "0", "1", "0", "95.45%", "After 09:10 AM", "Not Required", "HR Operations", "LOP days subject to payroll cutoff", "Sample attendance record"]
        },
        leave: {
            title: "Leave Request Details",
            sections: ["Employee Information", "Leave Application", "Leave Balance", "Approval Workflow & Comments"],
            fields: [
                ["Request ID", "Employee ID", "Department", "Designation", "Reporting Manager"],
                ["Leave Type", "From Date", "To Date", "Total Days", "Half Day", "Reason", "Contact During Leave", "Handover To", "Attachment"],
                ["Annual Entitlement", "Opening Balance", "Used This Year", "Pending Requests", "Available Balance"],
                ["Submitted On", "Manager", "Manager Decision", "HR Reviewer", "HR Decision", "Decision Remarks", "Last Updated"]
            ],
            defaults: ["EMP-003", "Finance", "Accountant", "Arjun Reddy", "Casual Leave", "13 Nov 2026", "14 Nov 2026", "2 days", "No", "Personal work", "+91 98765 41003", "Rahul Kumar", "Not required", "18 days", "18 days", "4 days", "2 days", "12 days", "12 Nov 2026 · 10:15 AM", "Arjun Reddy", "Pending", "HR Operations", "Awaiting Review", "Manager approval is pending", "12 Nov 2026"]
        },
        expenses: {
            title: "Expense Claim Details",
            sections: ["Employee & Claim Information", "Expense Breakdown", "Receipt & Payment Information", "Verification & Approval History"],
            fields: [
                ["Claim ID", "Employee ID", "Department", "Designation", "Reporting Manager", "Claim Date", "Expense Period", "Expense Category", "Payment Currency"],
                ["Purpose / Business Reason", "Merchant / Vendor", "Travel From", "Travel To", "Expense Date", "Amount", "Tax / GST", "Total Claim Amount", "Cost Centre", "Project Code"],
                ["Receipt / Invoice", "Receipt Number", "Payment Method", "Paid By", "Reimbursement Mode", "Bank Account", "Finance Reference"],
                ["Submitted On", "Manager Review", "Manager Remarks", "Finance Verification", "Approval Status", "Approved Amount", "Payment Status", "Payment Date", "Audit Remarks"]
            ],
            defaults: ["EMP-001", "Engineering", "Product Designer", "Arjun Reddy", "11 Nov 2026", "November 2026", "Travel", "INR", "Customer project site visit", "City Cab Services", "Vijayawada Office", "Hyderabad Customer Site", "10 Nov 2026", "₹4,200", "₹300", "₹4,500", "CC-ENG-01", "PRJ-01", "travel_receipt_EXP031.pdf", "CAB-2026-1108", "UPI", "Employee", "Bank Transfer", "XXXX XXXX 2841", "FIN-EXP-031", "11 Nov 2026", "Pending", "Awaiting manager review", "Not Started", "Pending", "—", "Not Paid", "—", "Original receipt to be verified"]
        },
        payroll: {
            title: "Payroll Record Details",
            sections: ["Employee & Pay Period", "Earnings Breakdown", "Deductions & Contributions", "Payment & Payslip Details"],
            fields: [
                ["Payroll Run ID", "Employee ID", "Employee Name", "Department", "Designation", "Pay Period", "Payable Days", "LOP Days", "Payment Date", "Payroll Status"],
                ["Basic Salary", "HRA", "Special Allowance", "Overtime", "Bonus / Incentive", "Arrears", "Gross Earnings"],
                ["Employee PF", "ESI", "Professional Tax", "TDS", "Other Deductions", "Total Deductions", "Employer PF", "CTC"],
                ["Net Pay", "Payment Mode", "Bank Name", "Account Number", "Transaction Reference", "Payslip", "Processed By", "Approved By"]
            ],
            defaults: ["PAY-2026-11", "EMP-001", "Ananya Rao", "Engineering", "Product Designer", "November 2026", "22 days", "0 days", "01 Dec 2026", "Draft", "₹25,000", "₹10,000", "₹8,000", "₹0", "₹0", "₹0", "₹43,000", "₹1,800", "₹0", "₹200", "₹0", "₹0", "₹2,000", "₹1,800", "₹5,88,000", "₹41,000", "Bank Transfer", "HDFC Bank", "XXXX XXXX 2841", "Not generated", "Available after approval", "Payroll Admin", "Finance Approver"]
        },
        employees: {
            title: "Employee Profile Details",
            sections: ["Personal & Contact Information", "Employment Details", "Compensation & Statutory Details", "Emergency Contact & Documents", "Employee Lifecycle History"],
            fields: [
                ["Employee ID", "Full Name", "Date of Birth", "Gender", "Personal Email", "Official Email", "Mobile Number", "Address"],
                ["Department", "Designation", "Employment Type", "Joining Date", "Work Location", "Reporting Manager", "Assigned Shift", "Employment Status"],
                ["Annual CTC", "Salary Frequency", "Payment Mode", "Bank Name", "Bank Account", "PAN", "UAN", "PF Applicable", "ESI Applicable"],
                ["Emergency Contact Name", "Relationship", "Emergency Mobile", "Identity Proof", "Address Proof", "Resume / Profile"],
                ["Onboarding Date", "Probation End Date", "Confirmation Date", "Last Designation Change", "Last Salary Revision", "Profile Last Updated"]
            ],
            defaults: ["EMP-001", "Ananya Rao", "14 Feb 1997", "Female", "ananya.rao@example.com", "ananya.rao@acme.example", "+91 98765 41001", "Benz Circle, Vijayawada, Andhra Pradesh", "Engineering", "Product Designer", "Full-time", "12 Apr 2025", "Vijayawada – Head Office", "Arjun Reddy", "General · 09:00 AM–06:00 PM", "Active", "₹5,88,000", "Monthly", "Bank Transfer", "HDFC Bank", "XXXX XXXX 2841", "ABCDE1234F", "100123456789", "Yes", "No", "Ravi Rao", "Father", "+91 98765 41011", "Aadhaar – Verified", "Utility Bill – Verified", "Ananya_Rao_Resume.pdf", "12 Apr 2025", "11 Oct 2025", "12 Oct 2025", "01 Apr 2026", "01 Apr 2026", "12 Nov 2026"]
        },
        inventory: {
            title: "Inventory Item Details",
            sections: ["Item & Classification", "Stock & Valuation", "Warehouse & Supplier", "Stock Movement History"],
            fields: [
                ["Item ID", "Item Name", "Category", "Item Type", "Description", "Unit of Measure", "Barcode / SKU"],
                ["Available Quantity", "Reserved Quantity", "Minimum Stock", "Reorder Level", "Stock Status", "Unit Cost", "Total Stock Value", "Batch / Serial Tracking"],
                ["Warehouse", "Storage Location", "Preferred Supplier", "Supplier Contact", "Last Goods Receipt", "Last Stock Audit"],
                ["Last Movement Date", "Last Transaction", "Reference Number", "Issued To", "Movement Quantity", "Recorded By"]
            ],
            defaults: ["IT Equipment", "Laptop / Desktop", "Computer equipment", "Each", "INV-IT-001", "24 units", "3 units", "5 units", "5 units", "In Stock", "₹62,000", "₹14,88,000", "Serial number tracked", "Main Warehouse · Vijayawada", "Rack A-04", "Dell Business India", "+91 40 4000 1000", "10 Nov 2026", "01 Nov 2026", "12 Nov 2026", "Department Issue", "ISS-084", "Engineering Department", "2 units", "Inventory Admin"]
        },
        assets: {
            title: "Asset Details",
            sections: ["Asset Identification", "Assignment & Custody", "Purchase & Warranty", "Service & Asset History"],
            fields: [
                ["Asset ID", "Asset Name", "Asset Category", "Brand / Model", "Serial Number", "Asset Description", "Asset Condition"],
                ["Assigned To", "Employee ID", "Department", "Location", "Assigned Date", "Custodian", "Asset Status"],
                ["Purchase Date", "Purchase Cost", "Supplier", "Invoice Number", "Warranty Start", "Warranty End", "Depreciation Method"],
                ["Last Maintenance", "Next Maintenance", "Service Provider", "Last Audit", "Return / Transfer History", "Asset Notes"]
            ],
            defaults: ["Dell Laptop", "IT Equipment", "Dell Latitude 5420", "DL5420-ACM-001", "Business laptop assigned for work", "Good", "Ananya Rao", "EMP-001", "Engineering", "Vijayawada – Head Office", "12 Apr 2025", "Ananya Rao", "Assigned", "12 Apr 2025", "₹62,000", "Dell Business India", "INV-DL-250412", "12 Apr 2025", "11 Apr 2028", "Straight Line", "01 Oct 2026", "01 Apr 2027", "Dell Service Centre", "12 Nov 2026", "No transfers recorded", "Company-owned asset"]
        },
        tasks: {
            title: "Task Details",
            sections: ["Task Overview", "Assignment & Schedule", "Progress & Expected Output", "Review, Approval & Collaboration"],
            fields: [
                ["Task ID", "Task Title", "Description", "Category", "Subcategory", "Task Type", "Department", "Project", "Priority"],
                ["Assigned By", "Assigned To", "Team", "Reviewer", "Approver", "Start Date", "Due Date", "Estimated Hours", "Actual Hours"],
                ["Current Status", "Progress", "Expected Output", "Work Completed", "Work Pending", "Challenges / Blockers", "Next Steps"],
                ["Created On", "Last Updated", "Review Comments", "Approval Comments", "Attachments", "Dependencies", "Activity Owner"]
            ],
            defaults: ["Develop Employee Login API", "Implement secure authentication endpoint and validation", "Software Development", "Backend API", "Project", "IT", "HRMS Platform", "High", "Arjun Reddy", "Ananya Rao", "Engineering Team", "Team Leader", "Department Manager", "10 Nov 2026", "15 Nov 2026", "12 hours", "8 hours", "In Progress", "65%", "Tested login API with documented endpoints", "Authentication endpoint and input validation completed", "Integration testing and error handling", "Waiting for identity service test credentials", "Complete integration tests and submit for review", "09 Nov 2026", "12 Nov 2026", "Reviewer feedback awaited", "Approval after successful review", "API_Specification.pdf", "Employee authentication module", "Ananya Rao"]
        },
        projects: {
            title: "Project Details",
            sections: ["Project Overview", "Scope, Team & Schedule", "Budget & Milestones", "Risks & Recent Activity"],
            fields: [
                ["Project ID", "Project Name", "Client / Business Unit", "Description", "Project Sponsor", "Project Manager", "Priority", "Current Status"],
                ["Project Scope", "Start Date", "Target End Date", "Team Size", "Departments", "Key Deliverables"],
                ["Approved Budget", "Actual Spend", "Budget Utilization", "Current Progress", "Next Milestone", "Milestone Due Date"],
                ["Key Risk", "Risk Level", "Mitigation", "Last Status Update", "Updated By", "Next Review Date"]
            ],
            defaults: ["Customer Portal", "Acme Customer Experience", "Build customer self-service portal for account access and service requests", "Operations Director", "Arjun Reddy", "High", "On Track", "Login, profile, service requests, request tracking, admin console and UAT", "01 Sep 2026", "15 Dec 2026", "6 members", "Engineering, Design, Operations", "Customer portal and admin console", "₹18,00,000", "₹9,40,000", "52%", "68%", "Integration Testing", "25 Nov 2026", "API integration dependency", "Medium", "Integration team confirmation pending", "12 Nov 2026", "Arjun Reddy", "20 Nov 2026"]
        },
        approvals: {
            title: "Approval Request Details",
            sections: ["Request Information", "Requester & Department", "Approval Routing", "Decision & Audit Trail"],
            fields: [
                ["Request ID", "Request Type", "Request Title", "Description", "Related Record ID", "Priority"],
                ["Requested By", "Employee ID", "Department", "Submitted Date", "Required By", "Attachments"],
                ["Current Approver", "Approval Level", "Workflow Name", "Previous Approver", "Next Approver", "SLA Due"],
                ["Current Status", "Decision", "Decision Date", "Decision Remarks", "Audit Reference", "Last Updated"]
            ],
            defaults: ["Leave Request", "Leave request – Meera Shah", "Two-day casual leave request for personal work", "LEV-021", "Normal", "Meera Shah", "EMP-003", "Finance", "12 Nov 2026", "13 Nov 2026", "Leave_Application.pdf", "Arjun Reddy", "Manager Approval", "Leave Approval Workflow", "Employee Submission", "HR Admin", "13 Nov 2026", "Pending", "Awaiting Manager Decision", "—", "—", "APR-AUD-2026-001", "12 Nov 2026"]
        },
        helpdesk: {
            title: "Helpdesk Ticket Details",
            sections: ["Ticket & Requester Information", "Issue Description", "Assignment & SLA", "Resolution & Communication History"],
            fields: [
                ["Ticket ID", "Subject", "Category", "Subcategory", "Priority", "Current Status"],
                ["Requested By", "Employee ID", "Department", "Reported On", "Issue Description", "Affected Module", "Attachment"],
                ["Assigned Agent", "Support Team", "SLA Response Due", "SLA Resolution Due", "Escalation Level", "Last Updated"],
                ["Resolution Summary", "Resolution Date", "Requester Confirmation", "Internal Notes", "Last Communication"]
            ],
            defaults: ["Unable to access payroll", "Application Access", "Login / Authentication", "High", "Open", "Rahul Kumar", "EMP-002", "Human Resources", "12 Nov 2026 · 09:10 AM", "Employee receives an access denied message while opening the payroll workspace.", "Payroll", "error_screenshot.png", "IT Support Agent", "IT Helpdesk", "12 Nov 2026 · 10:00 AM", "13 Nov 2026 · 05:00 PM", "Level 1", "12 Nov 2026", "Pending investigation", "—", "Awaiting User", "Access log review in progress", "12 Nov 2026 · 09:30 AM"]
        },
        recruitment: {
            title: "Candidate Profile Details",
            sections: ["Candidate Information", "Application & Job Details", "Skills & Experience", "Interview & Selection Workflow"],
            fields: [
                ["Candidate ID", "Candidate Name", "Email", "Phone", "Current Location", "Application Source"],
                ["Job Requisition ID", "Position", "Department", "Employment Type", "Applied Date", "Current Stage", "Expected Salary", "Notice Period"],
                ["Total Experience", "Current Employer", "Current Designation", "Key Skills", "Education", "Resume"],
                ["Interview Round", "Interviewer", "Interview Date", "Interview Mode", "Interview Score", "Feedback", "Next Action"]
            ],
            defaults: ["Kavya Nair", "kavya.nair@example.com", "+91 98765 41001", "Hyderabad", "LinkedIn", "JOB-014", "Frontend Developer", "Engineering", "Full-time", "02 Nov 2026", "Interview", "₹8–10 LPA", "30 days", "4.2 years", "BrightApps", "UI Developer", "React, JavaScript, TypeScript, HTML, CSS, Figma", "B.Tech Computer Science", "Kavya_Nair_Resume.pdf", "Technical Round 1", "Arjun Reddy · Engineering Lead", "20 Nov 2026 · 11:00 AM", "Video Interview", "4.2 / 5", "Strong React fundamentals and practical problem-solving.", "Technical Round 2"]
        },
        meetings: {
            title: "Meeting Details",
            sections: ["Meeting Information", "Participants & Agenda", "Meeting Notes & Decisions", "Follow-up Actions"],
            fields: [
                ["Meeting ID", "Meeting Title", "Meeting Type", "Date", "Start Time", "End Time", "Location / Link", "Organizer"],
                ["Participants", "Departments", "Agenda", "Required Preparation", "Meeting Status"],
                ["Minutes Recorded By", "Key Discussion", "Decisions Taken", "Meeting Attachments"],
                ["Action Item", "Assigned To", "Due Date", "Action Status", "Next Meeting"]
            ],
            defaults: ["Weekly Operations Review", "Internal Review", "12 Nov 2026", "03:00 PM", "04:00 PM", "Meeting Room A", "Operations Director", "Arjun Reddy, Ananya Rao, Rahul Kumar, Meera Shah", "Operations, Engineering, HR, Finance", "Review task progress, open approvals and operational blockers", "Bring department status updates", "Scheduled", "Meeting Coordinator", "Review of weekly delivery and pending actions", "Confirm owners for overdue items", "Operations_Review_Agenda.pdf", "Close open action items", "Arjun Reddy", "16 Nov 2026", "Open", "19 Nov 2026"]
        },
        documents: {
            title: "Document Details",
            sections: ["Document Information", "Ownership & Access Control", "Version & Review Information", "Document Review Checklist"],
            fields: [
                ["Document ID", "Document Name", "Document Type", "Category", "Description", "File Name"],
                ["Document Owner", "Department", "Access Scope", "Allowed Roles", "Confidentiality"],
                ["Version", "Uploaded By", "Uploaded Date", "Last Updated", "Review Date", "Expiry Date", "Document Status"],
                ["File Verified", "Category Confirmed", "Access Reviewed", "Expiry Checked", "Published To", "Review Remarks"]
            ],
            defaults: ["Employee Handbook.pdf", "PDF Document", "HR", "Official company employee handbook covering workplace policies and employee procedures.", "Employee_Handbook_v1.pdf", "Document Administrator", "Human Resources", "Organization employees · role based", "Employee, Manager, HR Admin", "Internal", "1.0", "HR Admin", "12 Nov 2026", "12 Nov 2026", "30 Nov 2026", "30 Nov 2027", "Published", "Verified", "Confirmed", "Reviewed", "Checked", "All authorized employees", "Current published version"]
        },
        shifts: {
            title: "Shift Configuration Details",
            sections: ["Shift Information", "Timing & Attendance Rules", "Assigned Employees", "Shift Change History"],
            fields: [
                ["Shift ID", "Shift Name", "Shift Type", "Working Days", "Shift Status"],
                ["Start Time", "End Time", "Break Duration", "Grace Period", "Overtime Rule", "Late Mark Rule", "Weekly Off"],
                ["Assigned Employee Count", "Department", "Shift Supervisor", "Effective From", "Effective To"],
                ["Created By", "Created Date", "Last Updated By", "Last Updated", "Shift Notes"]
            ],
            defaults: ["General Shift", "Day Shift", "Monday–Friday", "Active", "09:00 AM", "06:00 PM", "60 minutes", "10 minutes", "Manager approval required", "After 09:10 AM", "Saturday & Sunday", "24 employees", "Engineering & HR", "Arjun Reddy", "01 Nov 2026", "31 Mar 2027", "HR Admin", "01 Oct 2026", "HR Admin", "12 Nov 2026", "Standard office working hours"]
        },
        performance: {
            title: "Performance Review Details",
            sections: ["Employee & Review Cycle", "Goals & Key Results", "Competency Assessment", "Feedback & Development Plan"],
            fields: [
                ["Review ID", "Employee", "Employee ID", "Department", "Designation", "Reviewer", "Review Period", "Review Status"],
                ["Goal 1", "Goal 1 Rating", "Goal 2", "Goal 2 Rating", "Goal 3", "Goal 3 Rating", "Overall Rating"],
                ["Quality of Work", "Productivity", "Communication", "Teamwork", "Problem Solving", "Leadership"],
                ["Strengths", "Areas to Improve", "Manager Feedback", "Employee Comments", "Development Plan", "Next Review Date"]
            ],
            defaults: ["Ananya Rao", "EMP-001", "Engineering", "Product Designer", "Priya Menon", "Q3 2026", "Completed", "Deliver design system improvements", "4.5 / 5", "Improve design handoff quality", "4.0 / 5", "Support product release milestones", "4.5 / 5", "4.5 / 5", "4.5 / 5", "4.0 / 5", "4.5 / 5", "4.5 / 5", "4.0 / 5", "Strong ownership and design quality", "Improve documentation consistency", "Consistently delivers high-quality work.", "Interested in advanced product analytics.", "Advanced UX research and analytics training", "31 Dec 2026"]
        },
        training: {
            title: "Training Program Details",
            sections: ["Program Information", "Schedule & Trainer", "Participants & Attendance", "Assessment & Completion"],
            fields: [
                ["Training ID", "Program Name", "Category", "Description", "Training Status"],
                ["Trainer", "Training Mode", "Start Date", "End Date", "Duration", "Location / Link"],
                ["Target Audience", "Enrolled Employees", "Attendance", "Department", "Materials"],
                ["Assessment Type", "Passing Score", "Completion Rate", "Certificate", "Feedback Summary"]
            ],
            defaults: ["TRN-01", "Workplace Safety", "Compliance", "Workplace safety awareness and emergency procedures.", "Scheduled", "External Safety Trainer", "Classroom", "15 Nov 2026", "15 Nov 2026", "3 hours", "Training Room 2", "All Employees", "12 employees", "Pending", "All Departments", "Safety_Training_Guide.pdf", "Knowledge Assessment", "70%", "Not Started", "On successful completion", "Feedback will be collected after the session"]
        },
        finance: {
            title: "Finance Transaction Details",
            sections: ["Transaction Information", "Account & Cost Allocation", "Counterparty & Payment", "Verification & Audit"],
            fields: [
                ["Transaction ID", "Transaction Title", "Transaction Type", "Transaction Date", "Amount", "Currency", "Status"],
                ["Ledger Account", "Cost Centre", "Department", "Project Code", "Tax Category", "Financial Period"],
                ["Vendor / Customer", "Invoice Number", "Payment Method", "Payment Reference", "Due Date", "Settlement Date"],
                ["Created By", "Verified By", "Approved By", "Supporting Document", "Audit Notes"]
            ],
            defaults: ["Client payment", "Income", "12 Nov 2026", "₹2,50,000", "INR", "Received", "Accounts Receivable", "CC-SALES-01", "Sales", "PRJ-01", "GST 18%", "FY 2026–27", "Acme Customer", "INV-2026-101", "Bank Transfer", "UTR-DEMO-101", "12 Nov 2026", "12 Nov 2026", "Finance Admin", "Finance Manager", "Finance Head", "Client_Invoice_101.pdf", "Sample transaction for prototype review"]
        },
        tracking: {
            title: "Field Visit & Tracking Details",
            sections: ["Employee & Visit Information", "Location & Route Details", "Visit Purpose & Outcome", "Tracking & Verification"],
            fields: [
                ["Visit ID", "Employee", "Employee ID", "Department", "Visit Date", "Visit Status"],
                ["Customer / Site", "Site Address", "Check-in Time", "Check-out Time", "GPS Coordinates", "Travel Distance"],
                ["Visit Purpose", "Contact Person", "Work Performed", "Visit Outcome", "Follow-up Required"],
                ["Tracking Method", "Location Accuracy", "Last Location Update", "Reviewed By", "Review Remarks"]
            ],
            defaults: ["Arjun Reddy", "EMP-004", "Operations", "12 Nov 2026", "Completed", "ABC Customer Site", "Benz Circle, Vijayawada", "11:20 AM", "12:05 PM", "16.5062, 80.6480 (sample)", "8.4 km", "Customer implementation follow-up", "Site Manager", "Reviewed implementation progress and open issues", "Customer confirmed next review", "Yes – follow-up on 19 Nov", "Mobile GPS", "Within 20 metres (sample)", "12 Nov 2026 · 12:05 PM", "Operations Manager", "Visit report reviewed"]
        },
        notifications: {
            title: "Notification Details",
            sections: ["Notification Content", "Recipients & Delivery", "Schedule & Channel", "Delivery & Read Status"],
            fields: [
                ["Notification ID", "Title", "Message", "Notification Type", "Priority", "Related Module"],
                ["Audience", "Recipient Group", "Recipient Count", "Target Roles", "Created By"],
                ["Channel", "Scheduled At", "Sent At", "Expiry Date", "Delivery Status"],
                ["Delivered Count", "Read Count", "Failed Count", "Last Delivery Attempt", "Delivery Remarks"]
            ],
            defaults: ["Payroll processing reminder", "Payroll processing is scheduled for the current pay cycle.", "Reminder", "Normal", "Payroll", "All Employees", "All organization employees", "248", "Employee, Manager", "HR Admin", "In-app + Email", "12 Nov 2026 · 09:00 AM", "12 Nov 2026 · 09:00 AM", "30 Nov 2026", "Sent", "248", "216", "0", "12 Nov 2026 · 09:02 AM", "Demo notification delivered"]
        },
        access: {
            title: "User Access & Role Details",
            sections: ["User Account", "Role & Permissions", "Module Access", "Login & Security History"],
            fields: [
                ["User ID", "User Name", "Email", "Employee ID", "Account Status", "User Type"],
                ["Assigned Role", "Permission Level", "Data Scope", "Approval Authority", "Access Expiry"],
                ["Allowed Modules", "Restricted Modules", "Create Permission", "Edit Permission", "View Permission", "Delete Permission"],
                ["Last Login", "Login Method", "MFA Status", "Failed Login Attempts", "Last Permission Change", "Changed By"]
            ],
            defaults: ["Admin User", "admin@acme.example", "USR-01", "Active", "Administrator", "Super Admin", "Full Access", "Organization-wide", "All workflow approvals", "No expiry", "All Modules", "None", "Allowed", "Allowed", "Allowed", "Restricted by policy", "12 Nov 2026 · 09:00 AM", "Password + MFA", "Enabled", "0", "01 Nov 2026", "System Administrator"]
        },
        reports: {
            title: "Report Details",
            sections: ["Report Information", "Filters & Parameters", "Data Coverage", "Generation & Distribution"],
            fields: [
                ["Report ID", "Report Name", "Report Category", "Description", "Report Status"],
                ["Date Range", "Department Filter", "Branch Filter", "Employee Filter", "Selected Parameters"],
                ["Source Modules", "Records Included", "Data Refreshed At", "Validation Status"],
                ["Generated By", "Generated At", "Output Format", "Shared With", "Schedule", "Report Notes"]
            ],
            defaults: ["Employee Attendance Summary", "HR Analytics", "Monthly attendance overview by employee and department.", "Generated", "01 Nov 2026 – 30 Nov 2026", "All Departments", "All Branches", "All Employees", "Attendance status, late marks, leave and working days", "Attendance, Leave, Employee", "248 employees", "12 Nov 2026 · 08:00 AM", "Validated sample data", "HR Admin", "12 Nov 2026 · 08:05 AM", "PDF / Excel", "HR Manager", "Monthly", "Prototype report preview"]
        },
        organization: {
            title: "Organization Details",
            sections: ["Organization Profile", "Branch & Department", "Business Configuration", "Administration & Compliance"],
            fields: [
                ["Organization ID", "Organization Name", "Legal Name", "Industry", "Website", "Primary Contact"],
                ["Branch / Location", "Branch Code", "Address", "Department", "Department Head", "Employee Count"],
                ["Timezone", "Currency", "Financial Year", "Working Week", "Organization Status"],
                ["Created Date", "Organization Admin", "Tax Registration", "Compliance Status", "Last Updated"]
            ],
            defaults: ["Acme Technologies", "Acme Technologies Private Limited", "Information Technology", "www.acme.example", "admin@acme.example", "Head Office – Vijayawada", "VJA-HO", "Vijayawada, Andhra Pradesh, India", "Engineering", "Arjun Reddy", "42", "Asia/Kolkata (IST)", "INR", "April – March", "Monday–Friday", "Active", "01 Apr 2024", "Organization Admin", "GSTIN – Sample", "Configured", "12 Nov 2026"]
        },
        workflows: {
            title: "Workflow Configuration Details",
            sections: ["Workflow Overview", "Trigger & Conditions", "Approval Stages", "Escalation & Audit"],
            fields: [
                ["Workflow ID", "Workflow Name", "Module", "Description", "Workflow Status"],
                ["Trigger Event", "Applicable To", "Conditions", "Effective From", "Effective To"],
                ["Stage 1", "Stage 1 Role", "Stage 2", "Stage 2 Role", "Final Approver", "Required Approvals"],
                ["SLA", "Escalation Rule", "Notification Rule", "Created By", "Last Updated", "Workflow Version"]
            ],
            defaults: ["WF-01", "Leave Approval", "Leave", "Employee leave requests routed through manager and HR review.", "Active", "Leave request submitted", "All Employees", "Leave duration and leave balance validation", "01 Apr 2026", "31 Mar 2027", "Manager Review", "Reporting Manager", "HR Verification", "HR Admin", "HR Manager", "2 approvals", "2 business days", "Escalate to HR Manager after SLA", "Notify employee and approver at each stage", "Workflow Admin", "12 Nov 2026", "1.2"]
        },
        subscriptions: {
            title: "Subscription & Billing Details",
            sections: ["Subscription Plan", "Module Entitlements", "Billing & Renewal", "Usage & Account Status"],
            fields: [
                ["Subscription ID", "Plan Name", "Plan Type", "Subscription Status", "Organization"],
                ["Enabled Modules", "Total Module Limit", "Additional Modules", "User Limit", "Active Users"],
                ["Billing Cycle", "Start Date", "Renewal Date", "Next Invoice", "Billing Amount", "Payment Status"],
                ["Storage Used", "API Usage", "Support Level", "Account Manager", "Last Updated"]
            ],
            defaults: ["SUB-01", "Business Plan", "Annual", "Active", "Acme Technologies", "26", "28", "2", "300", "248", "Annual", "01 Apr 2026", "31 Mar 2027", "01 Apr 2027", "₹2,40,000", "Paid", "42 GB / 100 GB", "Within plan", "Priority Support", "Customer Success Team", "12 Nov 2026"]
        },
        security: {
            title: "Security & Audit Record Details",
            sections: ["Audit Event", "User & Session Information", "Resource & Change Details", "Security Review"],
            fields: [
                ["Audit ID", "Event Type", "Event Description", "Event Date & Time", "Result", "Severity"],
                ["User", "User ID", "Role", "IP Address", "Device / Browser", "Session ID"],
                ["Affected Module", "Affected Record", "Previous Value", "New Value", "Change Reason"],
                ["Reviewed By", "Review Status", "Review Date", "Security Notes", "Retention Policy"]
            ],
            defaults: ["Admin User", "Updated leave policy", "12 Nov 2026 · 10:42 AM", "Success", "Information", "USR-01", "Super Admin", "192.0.2.10 (sample)", "Chrome · Windows", "SESSION-DEMO-001", "Leave Management", "POL-LEAVE-01", "Version 1.1", "Version 1.2", "Policy revision", "Security Admin", "Reviewed", "12 Nov 2026", "No suspicious activity detected", "7 years"]
        },
        settings: {
            title: "Settings Configuration Details",
            sections: ["Setting Information", "Configuration Values", "Scope & Applicability", "Change History"],
            fields: [
                ["Setting ID", "Setting Name", "Category", "Description", "Setting Status"],
                ["Current Value", "Default Value", "Allowed Values", "Validation Rule", "Effective Date"],
                ["Applies To", "Organization / Branch", "Module", "Editable By", "Impact"],
                ["Last Modified By", "Last Modified", "Previous Value", "Change Reason", "Approval Status"]
            ],
            defaults: ["Organization Timezone", "Organization", "Default timezone for dates and schedules.", "Active", "Asia/Kolkata (IST)", "Asia/Kolkata (IST)", "UTC / Asia-Kolkata", "Must be a valid timezone", "01 Apr 2026", "Entire Organization", "Acme Technologies", "All Modules", "Organization Admin", "Date and time display", "Admin User", "12 Nov 2026", "UTC", "Organization configuration update", "Approved"]
        }
    };

    const EMPLOYEE_MODULES = {
        attendance: "My Attendance Details", leave: "My Leave Request Details", expenses: "My Expense Claim Details",
        payroll: "My Payslip Details", tasks: "My Task Details", projects: "My Project Details",
        assets: "My Assigned Asset Details", inventory: "My Material Request Details", documents: "My Document Details",
        meetings: "My Meeting Details", training: "My Training Details", performance: "My Performance Details",
        helpdesk: "My Support Ticket Details", notifications: "My Notification Details"
    };

    function esc(value) {
        return String(value == null || value === "" ? "—" : value).replace(/[&<>"']/g, function (c) {
            return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
        });
    }

    function makeDetails(module, rowValues, headers, role) {
        const cfg = MODULES[module] || {
            title: (module.charAt(0).toUpperCase() + module.slice(1)) + " Details",
            sections: ["Record Information", "Ownership & Responsibility", "Status & Dates", "Notes & Activity"],
            fields: [["Record ID", "Name", "Category", "Description", "Status"], ["Created By", "Assigned To", "Department", "Owner"], ["Created Date", "Due Date", "Last Updated", "Current Status"], ["Reference", "Remarks", "Attachments", "Last Action"]],
            defaults: ["Sample Record", "General", "Sample record details", "Active", "Admin User", "Assigned Employee", "Operations", "Module Owner", "12 Nov 2026", "20 Nov 2026", "12 Nov 2026", "Active", "REF-001", "Sample details for prototype review", "Supporting_Document.pdf", "Record reviewed"]
        };
        const raw = {};
        headers.forEach((h, i) => raw[h] = rowValues[i] || "—");
        const id = rowValues[0] || "DEMO-001";
        const firstText = rowValues.find(v => v && !/^₹?[\d,.]+$/.test(v)) || "Sample Record";
        const name = rowValues[1] || firstText;
        const allFields = cfg.fields.flat();
        const defaults = cfg.defaults || [];
        const values = {};
        allFields.forEach((field, i) => {
            if (raw[field] != null) values[field] = raw[field];
            else values[field] = defaults[i] || "—";
        });
        values["Record ID"] = values["Record ID"] || id;
        values["Employee ID"] = values["Employee ID"] || (/^EMP-/.test(id) ? id : "EMP-001");
        values["Employee Name"] = values["Employee Name"] || name;
        values["Employee"] = values["Employee"] || name;
        values["Claim ID"] = values["Claim ID"] || id;
        values["Attendance ID"] = values["Attendance ID"] || id;
        values["Request ID"] = values["Request ID"] || id;
        values["Task ID"] = values["Task ID"] || id;
        values["Project ID"] = values["Project ID"] || id;
        values["Asset ID"] = values["Asset ID"] || id;
        values["Item ID"] = values["Item ID"] || id;
        values["Ticket ID"] = values["Ticket ID"] || id;
        values["Document ID"] = values["Document ID"] || id;
        values["Notification ID"] = values["Notification ID"] || id;
        values["Meeting ID"] = values["Meeting ID"] || id;
        values["Review ID"] = values["Review ID"] || id;
        values["Training ID"] = values["Training ID"] || id;

        // Preserve visible row values exactly, and fill detail-only values with clearly marked demo examples.
        const sections = cfg.sections.map((section, index) => {
            const fields = cfg.fields[index] || [];
            const cells = fields.map(field => `<div class="omni-detail-field"><span>${esc(field)}</span><strong>${esc(values[field])}</strong></div>`).join("");
            return `<section class="omni-detail-section"><h3>${esc(section)}</h3><div class="omni-detail-grid">${cells}</div></section>`;
        }).join("");

        const timelineItems = [
            ["Record created", "12 Nov 2026 · 09:15 AM", "Record submitted in the demo workspace."],
            ["Initial review", "12 Nov 2026 · 10:30 AM", "Assigned to the responsible team for verification."],
            ["Current status", "12 Nov 2026 · 11:00 AM", String(raw.Status || raw.Stage || raw[headers[headers.length - 1]] || "Open") + " · Current prototype state"]
        ];
        const timeline = `<section class="omni-detail-section"><h3>Activity & History</h3><div class="omni-detail-timeline">${timelineItems.map((item, i) => `<div class="omni-timeline-item"><i></i><div><strong>${esc(item[0])}</strong><small>${esc(item[1])}</small><p>${esc(item[2])}</p></div></div>`).join("")}</div></section>`;
        const rowTable = `<section class="omni-detail-section"><h3>Original List Record</h3><div class="omni-detail-table-wrap"><table><thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody><tr>${rowValues.map(v => `<td>${esc(v)}</td>`).join("")}</tr></tbody></table></div></section>`;
        const note = `<div class="omni-detail-note">Prototype sample data: details shown here are illustrative examples for UI review. Connect the application to its database/API to display live employee and transaction records.</div>`;
        return `<div class="omni-detail-summary"><div><small>${esc(module.toUpperCase())} · ${esc(role.toUpperCase())} VIEW</small><h2>${esc(name)}</h2><p>${esc(id)} · ${esc(cfg.title)}</p></div><span class="omni-detail-status">${esc(raw.Status || raw.Stage || rowValues[rowValues.length - 1] || "Sample")}</span></div>${sections}${timeline}${rowTable}${note}`;
    }

    function open(button, role) {
        const row = button.closest("tr");
        if (!row) return false;
        const table = row.closest("table");
        const headerRow = table && table.querySelector("thead tr");
        const headers = headerRow ? Array.from(headerRow.querySelectorAll("th")).map(x => x.innerText.trim()) : [];
        const cells = Array.from(row.querySelectorAll("td"));
        const values = cells.slice(0, headers.length ? headers.length - 1 : cells.length).map(x => x.innerText.trim());
        const module = location.pathname.split("/").pop().replace(/\.html?$/i, "").toLowerCase();
        const cfg = MODULES[module];
        const title = (role === "employee" ? EMPLOYEE_MODULES[module] : null) || (cfg && cfg.title) || (module.charAt(0).toUpperCase() + module.slice(1) + " Details");
        const modal = document.getElementById("recordModal");
        const modalTitle = document.getElementById("modalTitle");
        const modalBody = document.getElementById("modalBody");
        if (!modal || !modalTitle || !modalBody) return false;
        modalTitle.textContent = title + " · " + (values[0] || "Record");
        modalBody.innerHTML = makeDetails(module, values, headers.slice(0, values.length), role);
        modal.querySelector(".modal")?.classList.add("omni-rich-detail-modal");
        modal.classList.add("show");
        return true;
    }

    window.OmniDetails = { open };
})();
