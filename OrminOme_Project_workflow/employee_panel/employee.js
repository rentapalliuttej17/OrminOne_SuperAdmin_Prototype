
/* ==========================================
   OrminOne - Employee Panel JavaScript
   Demo employee: EMP-001
========================================== */

/*
  DEMO MODE:
  This prototype uses sample data and localStorage.

  Production:
  Employee identity and permissions must come
  from the authenticated backend session.
*/

const EMPLOYEE = {
    id: "EMP-001",
    name: "Ananya Rao",
    department: "Engineering",
    designation: "Product Designer",
    branch: "Vijayawada Head Office",
    manager: "Arjun Reddy"
};


/* ==========================================
   SAMPLE DATA
========================================== */

let attendanceRecords = [
    {
        date: "24 Dec 2026",
        in: "09:05 AM",
        out: "--",
        hours: "Working",
        shift: "General",
        status: "Present"
    },
    {
        date: "23 Dec 2026",
        in: "09:00 AM",
        out: "06:05 PM",
        hours: "9h 05m",
        shift: "General",
        status: "Present"
    },
    {
        date: "22 Dec 2026",
        in: "09:15 AM",
        out: "06:00 PM",
        hours: "8h 45m",
        shift: "General",
        status: "Late"
    },
    {
        date: "21 Dec 2026",
        in: "--",
        out: "--",
        hours: "--",
        shift: "General",
        status: "Absent"
    },
    {
        date: "18 Dec 2026",
        in: "08:58 AM",
        out: "06:10 PM",
        hours: "9h 12m",
        shift: "General",
        status: "Present"
    }
];


let leaveRequests = [
    {
        id: "LV-001",
        type: "Casual Leave",
        from: "28 Dec 2026",
        to: "29 Dec 2026",
        days: 2,
        reason: "Personal work",
        status: "Pending",
        editable: true
    },
    {
        id: "LV-002",
        type: "Sick Leave",
        from: "10 Nov 2026",
        to: "10 Nov 2026",
        days: 1,
        reason: "Health reason",
        status: "Approved",
        editable: false
    }
];


let expenseClaims = [
    {
        id: "EXP-001",
        date: "20 Dec 2026",
        category: "Travel",
        description: "Client meeting travel",
        amount: 2500,
        receipt: "Uploaded",
        status: "Pending"
    },
    {
        id: "EXP-002",
        date: "18 Dec 2026",
        category: "Food",
        description: "Team meeting expense",
        amount: 1000,
        receipt: "Uploaded",
        status: "Draft"
    },
    {
        id: "EXP-003",
        date: "12 Dec 2026",
        category: "Travel",
        description: "Office travel",
        amount: 5000,
        receipt: "Uploaded",
        status: "Approved"
    }
];


let tasks = [
    {
        id: "TSK-001",
        name: "Design Dashboard UI",
        assignedBy: "Arjun Reddy",
        due: "26 Dec 2026",
        priority: "High",
        progress: 75,
        status: "In Progress"
    },
    {
        id: "TSK-002",
        name: "Prepare Wireframes",
        assignedBy: "Arjun Reddy",
        due: "27 Dec 2026",
        priority: "Medium",
        progress: 100,
        status: "Pending Review"
    },
    {
        id: "TSK-003",
        name: "Mobile App Screens",
        assignedBy: "Design Lead",
        due: "30 Dec 2026",
        priority: "High",
        progress: 40,
        status: "In Progress"
    },
    {
        id: "TSK-004",
        name: "Update Design System",
        assignedBy: "Arjun Reddy",
        due: "20 Dec 2026",
        priority: "Low",
        progress: 100,
        status: "Completed"
    },
    {
        id: "TSK-005",
        name: "Review User Feedback",
        assignedBy: "Design Lead",
        due: "31 Dec 2026",
        priority: "Medium",
        progress: 100,
        status: "Completed"
    }
];


let documents = [
    {
        name: "Resume.pdf",
        category: "Personal",
        date: "12 Apr 2022",
        status: "Verified"
    },
    {
        name: "PAN Card.pdf",
        category: "Identity",
        date: "12 Apr 2022",
        status: "Verified"
    },
    {
        name: "Address Proof.pdf",
        category: "Address",
        date: "12 Apr 2022",
        status: "Pending Verification"
    }
];


let notifications = [
    {
        title: "Leave Request Submitted",
        message: "Your leave request LV-001 is awaiting approval.",
        date: "Today",
        read: false
    },
    {
        title: "New Task Assigned",
        message: "Design Dashboard UI has been assigned to you.",
        date: "Yesterday",
        read: false
    },
    {
        title: "Payslip Available",
        message: "November 2026 payslip is available.",
        date: "20 Dec 2026",
        read: false
    }
];


let meetings = [
    {
        name: "Product Design Review",
        date: "26 Dec 2026",
        time: "10:30 AM",
        organizer: "Arjun Reddy",
        location: "Conference Room A",
        rsvp: "Pending"
    },
    {
        name: "Weekly Team Meeting",
        date: "27 Dec 2026",
        time: "11:00 AM",
        organizer: "Design Lead",
        location: "Online",
        rsvp: "Accepted"
    }
];


let tickets = [
    {
        id: "HD-001",
        subject: "Laptop Performance Issue",
        category: "IT Support",
        date: "22 Dec 2026",
        status: "Open"
    },
    {
        id: "HD-002",
        subject: "Software Access Request",
        category: "Access Support",
        date: "18 Dec 2026",
        status: "In Progress"
    }
];


let approvals = [
    {
        id: "LV-001",
        type: "Leave Request",
        date: "24 Dec 2026",
        approver: "Arjun Reddy",
        status: "Pending"
    },
    {
        id: "EXP-001",
        type: "Expense Claim",
        date: "20 Dec 2026",
        approver: "Finance Team",
        status: "Pending"
    },
    {
        id: "REG-001",
        type: "Attendance Regularization",
        date: "18 Dec 2026",
        approver: "Arjun Reddy",
        status: "Approved"
    }
];


let regularizationRequests = [
    {
        id: "REG-001",
        date: "18 Dec 2026",
        reason: "Missed attendance punch",
        time: "09:00 AM - 06:00 PM",
        status: "Approved"
    }
];


let fieldHistory = [
    {
        date: "20 Dec 2026",
        location: "Vijayawada Client Office",
        checkIn: "10:00 AM",
        checkOut: "12:30 PM",
        status: "Completed"
    }
];


let currentFieldDuty = "Not Started";


/* ==========================================
   COMMON UTILITIES
========================================== */

function formatCurrency(amount) {

    return "₹" + Number(amount).toLocaleString("en-IN");

}


function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}


function statusClass(status) {

    const value = status.toLowerCase();

    if (
        value.includes("approved") ||
        value.includes("completed") ||
        value.includes("present") ||
        value.includes("verified") ||
        value.includes("accepted")
    ) {
        return "status-success";
    }

    if (
        value.includes("pending") ||
        value.includes("progress") ||
        value.includes("late") ||
        value.includes("draft")
    ) {
        return "status-warning";
    }

    if (
        value.includes("rejected") ||
        value.includes("absent") ||
        value.includes("cancelled")
    ) {
        return "status-danger";
    }

    return "status-info";

}


function badge(status) {

    return `
        <span class="status-badge ${statusClass(status)}">
            ${escapeHTML(status)}
        </span>
    `;

}


function showToast(message) {

    const toast = document.getElementById("toastMessage");

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);

}


/* ==========================================
   NAVIGATION
========================================== */

const pageTitles = {

    dashboard: "Employee Dashboard",
    profile: "My Profile",
    attendance: "My Attendance",
    leave: "My Leave",
    expenses: "My Expenses",
    payroll: "My Payroll",
    tasks: "My Tasks",
    performance: "My Performance",
    documents: "My Documents",
    training: "My Training",
    meetings: "My Meetings",
    tracking: "Live Tracking",
    notifications: "My Notifications",
    helpdesk: "My Helpdesk",
    approvals: "My Approvals",
    settings: "My Settings"

};


function navigateToPage(page) {

    const target = document.getElementById("page-" + page);

    if (!target) return;

    document.querySelectorAll(".employee-page").forEach(section => {
        section.classList.remove("active");
    });

    target.classList.add("active");

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === page
        );
    });

    document.getElementById("pageTitle").textContent =
        pageTitles[page] || "Employee Workspace";

    document.getElementById("pageSubtitle").textContent =
        page === "dashboard"
            ? "Welcome to your personal workspace."
            : "Manage and view your own employee information.";

    history.replaceState(null, "", "#" + page);

    document.getElementById("employeeSidebar")
        .classList.remove("open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


document.addEventListener("click", function(event) {

    const pageLink = event.target.closest("[data-page]");

    if (pageLink) {

        event.preventDefault();

        navigateToPage(pageLink.dataset.page);

    }

});


const initialPage = location.hash.replace("#", "");

if (pageTitles[initialPage]) {
    navigateToPage(initialPage);
}


/* Mobile sidebar */

document.getElementById("mobileMenuButton")
    ?.addEventListener("click", function() {

        document.getElementById("employeeSidebar")
            .classList.toggle("open");

    });


/* Current date */

const currentDateElement = document.getElementById("currentDate");

if (currentDateElement) {

    currentDateElement.textContent =
        new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

}


/* ==========================================
   DASHBOARD RENDER
========================================== */

function renderDashboard() {

    const taskContainer =
        document.getElementById("dashboardTaskList");

    if (taskContainer) {

        taskContainer.innerHTML = tasks.slice(0, 3).map(task => `

            <div class="mini-task">

                <strong>${escapeHTML(task.name)}</strong>

                <p>
                    Due: ${escapeHTML(task.due)}
                    · ${badge(task.status)}
                </p>

            </div>

        `).join("");

    }


    const notificationContainer =
        document.getElementById("dashboardNotifications");

    if (notificationContainer) {

        notificationContainer.innerHTML = notifications
            .slice(0, 3)
            .map(item => `

                <div class="notification-item">

                    <strong>${escapeHTML(item.title)}</strong>

                    <p>${escapeHTML(item.message)}</p>

                    <small>${escapeHTML(item.date)}</small>

                </div>

            `).join("");

    }

}


/* ==========================================
   ATTENDANCE
========================================== */

function renderAttendance() {

    const tbody = document.getElementById("attendanceTable");

    if (!tbody) return;

    tbody.innerHTML = attendanceRecords.map(record => `

        <tr>

            <td>${escapeHTML(record.date)}</td>
            <td>${escapeHTML(record.in)}</td>
            <td>${escapeHTML(record.out)}</td>
            <td>${escapeHTML(record.hours)}</td>
            <td>${escapeHTML(record.shift)}</td>
            <td>${badge(record.status)}</td>

        </tr>

    `).join("");


    const requestBody =
        document.getElementById("regularizationTable");

    if (requestBody) {

        requestBody.innerHTML = regularizationRequests.map(request => `

            <tr>

                <td>${escapeHTML(request.id)}</td>
                <td>${escapeHTML(request.date)}</td>
                <td>${escapeHTML(request.reason)}</td>
                <td>${escapeHTML(request.time)}</td>
                <td>${badge(request.status)}</td>

            </tr>

        `).join("");

    }

}


let attendanceCheckedIn = false;
let attendanceCheckedOut = false;


function checkIn() {

    if (attendanceCheckedIn) {
        showToast("You have already checked in.");
        return;
    }

    attendanceCheckedIn = true;

    const time = new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
    });

    attendanceRecords.unshift({
        date: new Date().toLocaleDateString("en-IN"),
        in: time,
        out: "--",
        hours: "Working",
        shift: "General",
        status: "Present"
    });

    showToast("Attendance check-in recorded in demo.");

    renderAttendance();

}


function checkOut() {

    if (!attendanceCheckedIn) {
        showToast("Please check in first.");
        return;
    }

    if (attendanceCheckedOut) {
        showToast("You have already checked out.");
        return;
    }

    attendanceCheckedOut = true;

    const time = new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
    });

    attendanceRecords[0].out = time;
    attendanceRecords[0].hours = "Completed";

    const checkoutElement =
        document.getElementById("todayCheckout");

    if (checkoutElement) {
        checkoutElement.textContent = time;
    }

    showToast("Attendance check-out recorded in demo.");

    renderAttendance();

}


/* ==========================================
   LEAVE
========================================== */

function renderLeave() {

    const tbody = document.getElementById("leaveTable");

    if (!tbody) return;

    tbody.innerHTML = leaveRequests.map(request => {

        const cancelButton =
            request.status === "Pending" || request.status === "Draft"
                ? `<button class="btn btn-small"
                           data-action="cancel-leave"
                           data-id="${escapeHTML(request.id)}">
                       Cancel
                   </button>`
                : `<span class="helper-text">Not eligible</span>`;

        return `

            <tr>

                <td>${escapeHTML(request.id)}</td>
                <td>${escapeHTML(request.type)}</td>
                <td>${escapeHTML(request.from)}</td>
                <td>${escapeHTML(request.to)}</td>
                <td>${escapeHTML(request.days)}</td>
                <td>${escapeHTML(request.reason)}</td>
                <td>${badge(request.status)}</td>
                <td>${cancelButton}</td>

            </tr>

        `;

    }).join("");

}


function openLeaveForm() {

    openModal(
        "Apply Leave",
        `
        <div class="form-group">
            <label>Leave Type</label>

            <select name="leaveType" required>
                <option value="">Select Leave Type</option>
                <option>Casual Leave</option>
                <option>Sick Leave</option>
                <option>Earned Leave</option>
            </select>
        </div>

        <div class="form-group">
            <label>From Date</label>
            <input type="date" name="fromDate" required>
        </div>

        <div class="form-group">
            <label>To Date</label>
            <input type="date" name="toDate" required>
        </div>

        <div class="form-group">
            <label>Reason</label>
            <textarea name="reason" required></textarea>
        </div>
        `,
        "Submit Leave Request",
        function(formData) {

            const from = new Date(formData.fromDate + "T00:00:00");
            const to = new Date(formData.toDate + "T00:00:00");

            if (
                !Number.isFinite(from.getTime()) ||
                !Number.isFinite(to.getTime()) ||
                to < from
            ) {
                showToast("Please select valid leave dates.");
                return false;
            }

            const days =
                Math.round((to - from) / 86400000) + 1;

            const id = "LV-" + String(
                leaveRequests.length + 1
            ).padStart(3, "0");

            leaveRequests.unshift({

                id,
                type: formData.leaveType,
                from: formData.fromDate,
                to: formData.toDate,
                days,
                reason: formData.reason,
                status: "Pending",
                editable: true

            });

            approvals.unshift({
                id,
                type: "Leave Request",
                date: new Date().toLocaleDateString("en-IN"),
                approver: EMPLOYEE.manager,
                status: "Pending"
            });

            notifications.unshift({
                title: "Leave Request Submitted",
                message: "Your request " + id + " was submitted.",
                date: "Today",
                read: false
            });

            renderAll();

            showToast("Leave request submitted successfully.");

            return true;

        }
    );

}


function cancelLeave(id) {

    const request = leaveRequests.find(item => item.id === id);

    if (!request) return;

    if (!["Pending", "Draft"].includes(request.status)) {
        showToast("This leave request cannot be cancelled.");
        return;
    }

    if (!confirm("Are you sure you want to cancel this request?")) {
        return;
    }

    request.status = "Cancelled";

    renderAll();

    showToast("Leave request cancelled in demo.");

}


/* ==========================================
   EXPENSES
========================================== */

function renderExpenses() {

    const tbody = document.getElementById("expenseTable");

    if (!tbody) return;

    tbody.innerHTML = expenseClaims.map(item => `

        <tr>

            <td>${escapeHTML(item.id)}</td>
            <td>${escapeHTML(item.date)}</td>
            <td>${escapeHTML(item.category)}</td>
            <td>${escapeHTML(item.description)}</td>
            <td>${formatCurrency(item.amount)}</td>
            <td>${escapeHTML(item.receipt)}</td>
            <td>${badge(item.status)}</td>

            <td>

                ${
                    item.status === "Draft"
                        ? `<button class="btn btn-small"
                                   data-action="cancel-expense"
                                   data-id="${escapeHTML(item.id)}">
                               Cancel Draft
                           </button>`
                        : `<span class="helper-text">View only</span>`
                }

            </td>

        </tr>

    `).join("");

    const count = document.getElementById("expenseCount");

    if (count) {
        count.textContent = expenseClaims.length;
    }

}


function openExpenseForm() {

    openModal(
        "Submit Expense Claim",
        `
        <div class="form-group">
            <label>Expense Category</label>

            <select name="category" required>
                <option value="">Select Category</option>
                <option>Travel</option>
                <option>Food</option>
                <option>Accommodation</option>
                <option>Other</option>
            </select>
        </div>

        <div class="form-group">
            <label>Expense Date</label>
            <input type="date" name="date" required>
        </div>

        <div class="form-group">
            <label>Amount (₹)</label>
            <input type="number"
                   name="amount"
                   min="1"
                   step="0.01"
                   required>
        </div>

        <div class="form-group">
            <label>Description</label>
            <textarea name="description" required></textarea>
        </div>

        <div class="form-group">
            <label>Receipt Attachment</label>
            <input type="file"
                   name="receipt"
                   accept=".jpg,.jpeg,.png,.pdf">
        </div>
        `,
        "Submit Claim",
        function(formData) {

            const file =
                document.querySelector('[name="receipt"]')?.files[0];

            if (file && file.size > 5 * 1024 * 1024) {
                showToast("Receipt must be 5 MB or smaller.");
                return false;
            }

            const id = "EXP-" + String(
                expenseClaims.length + 1
            ).padStart(3, "0");

            expenseClaims.unshift({

                id,
                date: formData.date,
                category: formData.category,
                description: formData.description,
                amount: Number(formData.amount),
                receipt: file ? file.name : "Not Uploaded",
                status: "Pending"

            });

            approvals.unshift({
                id,
                type: "Expense Claim",
                date: new Date().toLocaleDateString("en-IN"),
                approver: "Finance Team",
                status: "Pending"
            });

            renderAll();

            showToast("Expense claim submitted in demo.");

            return true;

        }
    );

}


function cancelExpense(id) {

    const item = expenseClaims.find(claim => claim.id === id);

    if (!item || item.status !== "Draft") {
        showToast("Only draft claims can be cancelled.");
        return;
    }

    item.status = "Cancelled";

    renderExpenses();

    showToast("Draft claim cancelled.");

}


/* ==========================================
   TASKS
========================================== */

function renderTasks() {

    const tbody = document.getElementById("taskTable");

    if (!tbody) return;

    tbody.innerHTML = tasks.map(task => `

        <tr>

            <td>${escapeHTML(task.id)}</td>
            <td>${escapeHTML(task.name)}</td>
            <td>${escapeHTML(task.assignedBy)}</td>
            <td>${escapeHTML(task.due)}</td>
            <td>${escapeHTML(task.priority)}</td>

            <td>
                ${escapeHTML(task.progress)}%
            </td>

            <td>${badge(task.status)}</td>

            <td>

                ${
                    task.status !== "Completed" &&
                    task.status !== "Pending Review"
                        ? `<button class="btn btn-small"
                                   data-action="update-task"
                                   data-id="${escapeHTML(task.id)}">
                               Update
                           </button>`
                        : `<button class="btn btn-small"
                                   data-action="view-task"
                                   data-id="${escapeHTML(task.id)}">
                               View
                           </button>`
                }

            </td>

        </tr>

    `).join("");

}


function updateTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) return;

    openModal(
        "Update Task Progress",
        `
        <div class="form-group">
            <label>Task</label>
            <input value="${escapeHTML(task.name)}" disabled>
        </div>

        <div class="form-group">
            <label>Progress Percentage</label>
            <input type="number"
                   name="progress"
                   min="0"
                   max="100"
                   value="${task.progress}"
                   required>
        </div>

        <div class="form-group">
            <label>Work Update</label>
            <textarea name="update" required></textarea>
        </div>
        `,
        "Save Progress",
        function(formData) {

            const progress = Number(formData.progress);

            if (progress < 0 || progress > 100) {
                showToast("Progress must be between 0 and 100.");
                return false;
            }

            task.progress = progress;

            task.status =
                progress === 100 ? "Pending Review" : "In Progress";

            renderTasks();

            showToast("Task progress updated.");

            return true;

        }
    );

}


function viewTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) return;

    openModal(
        "Task Details",
        `
        <p><strong>Task ID:</strong> ${escapeHTML(task.id)}</p>
        <p><strong>Task:</strong> ${escapeHTML(task.name)}</p>
        <p><strong>Assigned By:</strong> ${escapeHTML(task.assignedBy)}</p>
        <p><strong>Due Date:</strong> ${escapeHTML(task.due)}</p>
        <p><strong>Progress:</strong> ${task.progress}%</p>
        <p><strong>Status:</strong> ${escapeHTML(task.status)}</p>
        `,
        "Close",
        null
    );

}


/* ==========================================
   DOCUMENTS
========================================== */

function renderDocuments() {

    const tbody = document.getElementById("documentTable");

    if (!tbody) return;

    tbody.innerHTML = documents.map(doc => `

        <tr>

            <td>${escapeHTML(doc.name)}</td>
            <td>${escapeHTML(doc.category)}</td>
            <td>${escapeHTML(doc.date)}</td>
            <td>${badge(doc.status)}</td>

            <td>
                <button class="btn btn-small"
                        data-action="view-document"
                        data-id="${escapeHTML(doc.name)}">
                    View Details
                </button>
            </td>

        </tr>

    `).join("");

}


function uploadDocument() {

    openModal(
        "Upload My Document",
        `
        <div class="form-group">
            <label>Document Category</label>

            <select name="category" required>
                <option value="">Select Category</option>
                <option>Personal</option>
                <option>Identity</option>
                <option>Education</option>
                <option>Address</option>
                <option>Other</option>
            </select>
        </div>

        <div class="form-group">
            <label>Select Document</label>

            <input type="file"
                   name="document"
                   accept=".pdf,.jpg,.jpeg,.png"
                   required>
        </div>
        `,
        "Upload",
        function(formData) {

            const file =
                document.querySelector('[name="document"]')?.files[0];

            if (!file) {
                showToast("Please select a document.");
                return false;
            }

            if (file.size > 5 * 1024 * 1024) {
                showToast("File must be 5 MB or smaller.");
                return false;
            }

            documents.unshift({
                name: file.name,
                category: formData.category,
                date: new Date().toLocaleDateString("en-IN"),
                status: "Pending Verification"
            });

            renderDocuments();

            showToast("Document added to demo records.");

            return true;

        }
    );

}


/* ==========================================
   NOTIFICATIONS
========================================== */

function renderNotifications() {

    const container =
        document.getElementById("notificationList");

    if (!container) return;

    container.innerHTML = notifications.map((item, index) => `

        <div class="notification-item">

            <strong>${escapeHTML(item.title)}</strong>

            <p>${escapeHTML(item.message)}</p>

            <small>${escapeHTML(item.date)}</small>

            <p>
                ${item.read
                    ? badge("Read")
                    : `<button class="btn btn-small"
                               data-action="mark-read"
                               data-id="${index}">
                           Mark as Read
                       </button>`
                }
            </p>

        </div>

    `).join("");

}


function markRead(index) {

    if (!notifications[index]) return;

    notifications[index].read = true;

    renderNotifications();

    showToast("Notification marked as read.");

}


function markAllRead() {

    notifications.forEach(item => {
        item.read = true;
    });

    renderAll();

    showToast("All notifications marked as read.");

}


/* ==========================================
   MEETINGS
========================================== */

function renderMeetings() {

    const tbody = document.getElementById("meetingTable");

    if (!tbody) return;

    tbody.innerHTML = meetings.map((meeting, index) => `

        <tr>

            <td>${escapeHTML(meeting.name)}</td>
            <td>${escapeHTML(meeting.date)}</td>
            <td>${escapeHTML(meeting.time)}</td>
            <td>${escapeHTML(meeting.organizer)}</td>
            <td>${escapeHTML(meeting.location)}</td>

            <td>

                <select data-action="meeting-rsvp"
                        data-id="${index}">

                    <option ${meeting.rsvp === "Pending" ? "selected" : ""}>
                        Pending
                    </option>

                    <option ${meeting.rsvp === "Accepted" ? "selected" : ""}>
                        Accepted
                    </option>

                    <option ${meeting.rsvp === "Declined" ? "selected" : ""}>
                        Declined
                    </option>

                </select>

            </td>

        </tr>

    `).join("");

}


/* ==========================================
   LIVE TRACKING
========================================== */

function renderTracking() {

    const tbody = document.getElementById("trackingTable");

    if (!tbody) return;

    tbody.innerHTML = fieldHistory.map(item => `

        <tr>

            <td>${escapeHTML(item.date)}</td>
            <td>${escapeHTML(item.location)}</td>
            <td>${escapeHTML(item.checkIn)}</td>
            <td>${escapeHTML(item.checkOut)}</td>
            <td>${badge(item.status)}</td>

        </tr>

    `).join("");

    const status = document.getElementById("fieldDutyStatus");

    if (status) {
        status.textContent = currentFieldDuty;
    }

}


function fieldCheckIn() {

    if (currentFieldDuty === "In Progress") {
        showToast("Field duty already started.");
        return;
    }

    currentFieldDuty = "In Progress";

    showToast("Field duty check-in recorded in demo.");

    renderTracking();

}


function fieldCheckOut() {

    if (currentFieldDuty !== "In Progress") {
        showToast("Please check in before checking out.");
        return;
    }

    currentFieldDuty = "Completed";

    fieldHistory.unshift({
        date: new Date().toLocaleDateString("en-IN"),
        location: "Assigned Client Site",
        checkIn: "Recorded",
        checkOut: "Recorded",
        status: "Completed"
    });

    renderTracking();

    showToast("Field duty completed in demo.");

}


/* ==========================================
   HELPDESK
========================================== */

function renderTickets() {

    const tbody = document.getElementById("ticketTable");

    if (!tbody) return;

    tbody.innerHTML = tickets.map(ticket => `

        <tr>

            <td>${escapeHTML(ticket.id)}</td>
            <td>${escapeHTML(ticket.subject)}</td>
            <td>${escapeHTML(ticket.category)}</td>
            <td>${escapeHTML(ticket.date)}</td>
            <td>${badge(ticket.status)}</td>

            <td>
                <button class="btn btn-small"
                        data-action="view-ticket"
                        data-id="${escapeHTML(ticket.id)}">
                    View / Reply
                </button>
            </td>

        </tr>

    `).join("");

}


function createTicket() {

    openModal(
        "Create Helpdesk Ticket",
        `
        <div class="form-group">
            <label>Category</label>

            <select name="category" required>
                <option value="">Select Category</option>
                <option>IT Support</option>
                <option>HR Support</option>
                <option>Payroll Support</option>
                <option>Access Support</option>
                <option>Other</option>
            </select>
        </div>

        <div class="form-group">
            <label>Subject</label>
            <input name="subject" required>
        </div>

        <div class="form-group">
            <label>Description</label>
            <textarea name="description" required></textarea>
        </div>
        `,
        "Create Ticket",
        function(formData) {

            const id = "HD-" + String(
                tickets.length + 1
            ).padStart(3, "0");

            tickets.unshift({
                id,
                subject: formData.subject,
                category: formData.category,
                date: new Date().toLocaleDateString("en-IN"),
                status: "Open"
            });

            renderTickets();

            showToast("Helpdesk ticket created.");

            return true;

        }
    );

}


function viewTicket(id) {

    const ticket = tickets.find(item => item.id === id);

    if (!ticket) return;

    openModal(
        "Helpdesk Ticket Details",
        `
        <p><strong>Ticket ID:</strong> ${escapeHTML(ticket.id)}</p>
        <p><strong>Subject:</strong> ${escapeHTML(ticket.subject)}</p>
        <p><strong>Category:</strong> ${escapeHTML(ticket.category)}</p>
        <p><strong>Status:</strong> ${escapeHTML(ticket.status)}</p>

        <div class="form-group">
            <label>Your Reply</label>
            <textarea name="reply" required></textarea>
        </div>
        `,
        "Submit Reply",
        function(formData) {

            showToast("Reply submitted in demo.");

            return true;

        }
    );

}


/* ==========================================
   MY APPROVALS
========================================== */

function renderApprovals() {

    const tbody = document.getElementById("approvalTable");

    if (!tbody) return;

    tbody.innerHTML = approvals.map(item => `

        <tr>

            <td>${escapeHTML(item.id)}</td>
            <td>${escapeHTML(item.type)}</td>
            <td>${escapeHTML(item.date)}</td>
            <td>${escapeHTML(item.approver)}</td>
            <td>${badge(item.status)}</td>

            <td>
                <button class="btn btn-small"
                        data-action="view-approval"
                        data-id="${escapeHTML(item.id)}">
                    View Status
                </button>
            </td>

        </tr>

    `).join("");

}


/* ==========================================
   REGULARIZATION
========================================== */

function openRegularizationForm() {

    openModal(
        "Attendance Regularization",
        `
        <div class="form-group">
            <label>Attendance Date</label>
            <input type="date" name="date" required>
        </div>

        <div class="form-group">
            <label>Requested Check-in</label>
            <input type="time" name="checkIn" required>
        </div>

        <div class="form-group">
            <label>Requested Check-out</label>
            <input type="time" name="checkOut" required>
        </div>

        <div class="form-group">
            <label>Reason</label>
            <textarea name="reason" required></textarea>
        </div>
        `,
        "Submit Request",
        function(formData) {

            const id = "REG-" + String(
                regularizationRequests.length + 1
            ).padStart(3, "0");

            regularizationRequests.unshift({
                id,
                date: formData.date,
                reason: formData.reason,
                time: formData.checkIn + " - " + formData.checkOut,
                status: "Pending"
            });

            approvals.unshift({
                id,
                type: "Attendance Regularization",
                date: new Date().toLocaleDateString("en-IN"),
                approver: EMPLOYEE.manager,
                status: "Pending"
            });

            renderAttendance();
            renderApprovals();

            showToast("Regularization request submitted.");

            return true;

        }
    );

}


/* ==========================================
   PERFORMANCE
========================================== */

function openSelfAssessment() {

    openModal(
        "My Self Assessment",
        `
        <div class="form-group">
            <label>Key Achievements</label>
            <textarea name="achievements" required></textarea>
        </div>

        <div class="form-group">
            <label>Areas for Improvement</label>
            <textarea name="improvement" required></textarea>
        </div>

        <div class="form-group">
            <label>Employee Comments</label>
            <textarea name="comments"></textarea>
        </div>
        `,
        "Submit Assessment",
        function() {

            showToast("Self-assessment submitted in demo.");

            return true;

        }
    );

}


/* ==========================================
   TRAINING
========================================== */

function startTraining() {

    openModal(
        "Training Program",
        `
        <p><strong>Training:</strong> Workplace Security</p>

        <p>
            Complete the assigned training content and
            submit the assessment.
        </p>

        <div class="form-group">
            <label>Assessment Response</label>

            <textarea name="answer"
                      placeholder="Enter your training assessment response"
                      required></textarea>
        </div>
        `,
        "Submit Assessment",
        function() {

            showToast("Training assessment submitted in demo.");

            return true;

        }
    );

}


/* ==========================================
   PAYSLIP
========================================== */

function viewPayslip() {

    openModal(
        "November 2026 Payslip",
        `
        <p><strong>Employee:</strong> Ananya Rao</p>
        <p><strong>Employee ID:</strong> EMP-001</p>
        <p><strong>Department:</strong> Engineering</p>
        <p><strong>Gross Salary:</strong> ₹70,000</p>
        <p><strong>Deductions:</strong> ₹5,000</p>
        <p><strong>Net Pay:</strong> ₹65,000</p>
        <p><strong>Payment Mode:</strong> Bank Transfer</p>
        `,
        "Close",
        null
    );

}


/* ==========================================
   MODAL SYSTEM
========================================== */

let modalSubmitCallback = null;


function openModal(title, body, buttonText, callback) {

    const modal = document.getElementById("employeeModal");

    document.getElementById("modalTitle").textContent = title;

    document.getElementById("modalBody").innerHTML = body;

    document.getElementById("modalSubmitButton").textContent =
        buttonText;

    modalSubmitCallback = callback;

    modal.classList.add("show");

    const submitButton =
        document.getElementById("modalSubmitButton");

    submitButton.style.display = callback ? "inline-block" : "none";

}


function closeModal() {

    document.getElementById("employeeModal")
        .classList.remove("show");

    document.getElementById("employeeActionForm").reset();

    modalSubmitCallback = null;

}


document.getElementById("employeeActionForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (!modalSubmitCallback) {
            closeModal();
            return;
        }

        const formData = Object.fromEntries(
            new FormData(this).entries()
        );

        const success = modalSubmitCallback(formData);

        if (success !== false) {
            closeModal();
        }

    });


/* ==========================================
   PROFILE UPDATE
========================================== */

function editProfile() {

    openModal(
        "Update Permitted Profile Details",
        `
        <div class="form-group">
            <label>Personal Email</label>
            <input type="email"
                   name="email"
                   value="ananya.rao@acmetechnologies.in"
                   required>
        </div>

        <div class="form-group">
            <label>Mobile Number</label>
            <input type="tel"
                   name="mobile"
                   value="+91 98765 41001"
                   required>
        </div>

        <div class="form-group">
            <label>Residential Address</label>
            <textarea name="address" required>Benz Circle, Vijayawada, Andhra Pradesh</textarea>
        </div>
        `,
        "Submit Update",
        function(formData) {

            showToast(
                "Profile update request submitted for approval."
            );

            return true;

        }
    );

}


/* ==========================================
   PASSWORD & PREFERENCES
========================================== */

document.getElementById("passwordForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const current =
            this.elements.currentPassword.value;

        const newPassword =
            this.elements.newPassword.value;

        const confirm =
            this.elements.confirmPassword.value;

        if (newPassword !== confirm) {
            showToast("New passwords do not match.");
            return;
        }

        if (current === newPassword) {
            showToast("New password must be different.");
            return;
        }

        showToast(
            "Demo validation completed. Connect backend to change password."
        );

        this.reset();

    });


document.getElementById("preferencesForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const values = Object.fromEntries(
            new FormData(this).entries()
        );

        try {
            localStorage.setItem(
                "employeePreferences",
                JSON.stringify(values)
            );
        } catch (error) {
            showToast("Preferences could not be saved.");
            return;
        }

        showToast("Preferences saved in this browser.");

    });


/* ==========================================
   GLOBAL BUTTON ACTIONS
========================================== */

document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const id = button.dataset.id;

    switch (action) {

        case "checkin":
            checkIn();
            break;

        case "checkout":
            checkOut();
            break;

        case "apply-leave":
            openLeaveForm();
            break;

        case "cancel-leave":
            cancelLeave(id);
            break;

        case "add-expense":
            openExpenseForm();
            break;

        case "cancel-expense":
            cancelExpense(id);
            break;

        case "update-task":
            updateTask(id);
            break;

        case "view-task":
            viewTask(id);
            break;

        case "regularization":
            openRegularizationForm();
            break;

        case "edit-profile":
            editProfile();
            break;

        case "upload-document":
            uploadDocument();
            break;

        case "mark-read":
            markRead(Number(id));
            break;

        case "mark-all-read":
            markAllRead();
            break;

        case "create-ticket":
            createTicket();
            break;

        case "view-ticket":
            viewTicket(id);
            break;

        case "view-approval": {

            const item = approvals.find(row => row.id === id);

            if (item) {
                openModal(
                    "Request Status",
                    `
                    <p><strong>Request:</strong> ${escapeHTML(item.id)}</p>
                    <p><strong>Type:</strong> ${escapeHTML(item.type)}</p>
                    <p><strong>Approver:</strong> ${escapeHTML(item.approver)}</p>
                    <p><strong>Status:</strong> ${escapeHTML(item.status)}</p>
                    `,
                    "Close",
                    null
                );
            }

            break;
        }

        case "field-checkin":
            fieldCheckIn();
            break;

        case "field-checkout":
            fieldCheckOut();
            break;

        case "self-assessment":
            openSelfAssessment();
            break;

        case "training":
            startTraining();
            break;

        case "payslip":
            viewPayslip();
            break;

        case "view-review":

            showToast("Opening your previous appraisal record.");

            break;

        case "view-document": {

            const documentItem = documents.find(
                doc => doc.name === id
            );

            if (documentItem) {

                openModal(
                    "My Document Details",
                    `
                    <p><strong>Document:</strong> ${escapeHTML(documentItem.name)}</p>
                    <p><strong>Category:</strong> ${escapeHTML(documentItem.category)}</p>
                    <p><strong>Uploaded:</strong> ${escapeHTML(documentItem.date)}</p>
                    <p><strong>Status:</strong> ${escapeHTML(documentItem.status)}</p>
                    `,
                    "Close",
                    null
                );

            }

            break;
        }

        case "close-modal":
            closeModal();
            break;

        case "logout":

            if (confirm("Are you sure you want to logout?")) {
                window.location.href = "../index.html";
            }

            break;

    }

});


/* Meeting RSVP */

document.addEventListener("change", function(event) {

    const select = event.target.closest(
        '[data-action="meeting-rsvp"]'
    );

    if (!select) return;

    const index = Number(select.dataset.id);

    if (!meetings[index]) return;

    meetings[index].rsvp = select.value;

    showToast("Meeting RSVP updated in demo.");

});


/* ==========================================
   RENDER ALL MODULES
========================================== */

function renderAll() {

    renderDashboard();
    renderAttendance();
    renderLeave();
    renderExpenses();
    renderTasks();
    renderDocuments();
    renderNotifications();
    renderMeetings();
    renderTracking();
    renderTickets();
    renderApprovals();

}


/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener("DOMContentLoaded", function() {

    renderAll();

});
