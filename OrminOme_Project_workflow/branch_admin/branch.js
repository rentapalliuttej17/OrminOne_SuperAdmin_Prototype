
/* =========================================
   OrminOne - Branch Admin Dashboard
========================================= */

/* Sidebar dropdowns */

document.querySelectorAll(".nav-toggle").forEach(button => {
    button.addEventListener("click", function () {
        const submenu = this.nextElementSibling;
        const isOpen = submenu.classList.contains("show");

        document.querySelectorAll(".nav-submenu").forEach(menu => {
            menu.classList.remove("show");
        });

        document.querySelectorAll(".nav-toggle").forEach(item => {
            item.classList.remove("expanded");
        });

        if (!isOpen) {
            submenu.classList.add("show");
            this.classList.add("expanded");
        }
    });
});

/* Dashboard search */

function searchDashboard() {
    const input = document.getElementById("dashboardSearch");
    if (!input) return;

    const query = input.value.trim().toLowerCase();

    if (!query) {
        alert("Enter an employee, task or module name.");
        return;
    }

    const links = Array.from(
        document.querySelectorAll(".nav-menu a, .module-card")
    );

    const match = links.find(link =>
        link.textContent.toLowerCase().includes(query)
    );

    if (match) {
        window.location.href = match.getAttribute("href");
    } else {
        alert("No matching module found in this dashboard.");
    }
}

/* Branch information */

const currentBranch = {
    branchId: "BR-003",
    branchName: "Bengaluru Branch",
    organization: "ABC Technologies",
    location: "Whitefield, Bengaluru"
};

console.log("Current Branch:", currentBranch);

/*
    IMPORTANT:
    In production, branchId must come from the
    authenticated server session or access token.
    Do not trust a browser-side branch ID to enforce security.
*/

/* Demo dashboard search with Enter key */

const dashboardSearch = document.getElementById("dashboardSearch");

if (dashboardSearch) {
    dashboardSearch.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            searchDashboard();
        }
    });
}

/* Highlight the current navigation item */

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-menu a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage && linkPage === currentPage) {
        link.classList.add("active");
    }
});


/* =========================
   SIDEBAR SUBMENU
========================= */

function toggleMenu(menuId, element) {

    const menu = document.getElementById(menuId);

    if (!menu) {
        return;
    }

    menu.classList.toggle("show");

    element.classList.toggle("open");

}


/* =========================
   PROFILE DROPDOWN
========================= */

document.addEventListener("DOMContentLoaded", function () {

    const profileBtn = document.getElementById("profileBtn");
    const dropdown = document.getElementById("dropdown");

    if (profileBtn && dropdown) {

        profileBtn.addEventListener("click", function (event) {

            event.stopPropagation();

            dropdown.classList.toggle("show");

        });

        document.addEventListener("click", function (event) {

            if (!event.target.closest(".profile-menu")) {

                dropdown.classList.remove("show");

            }

        });

    }


    /* =========================
       TENANT REGISTRATION
    ========================= */

    const tenantForm = document.getElementById("tenantForm");

    if (tenantForm) {

        tenantForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const formData = new FormData(tenantForm);

            const tenant = {

                id: "TEN-" + Date.now(),

                tenantName: formData.get("tenantName"),

                email: formData.get("email"),

                phone: formData.get("phone"),

                industry: formData.get("industry"),

                country: formData.get("country"),

                plan: formData.get("plan"),

                status: "Registered"

            };


            let tenants = JSON.parse(
                localStorage.getItem("orminoneTenants") || "[]"
            );


            tenants.push(tenant);


            localStorage.setItem(
                "orminoneTenants",
                JSON.stringify(tenants)
            );


            const message = document.getElementById("formMessage");

            if (message) {

                message.textContent =
                    "Tenant Registered Successfully. ID: " + tenant.id;

                message.style.color = "green";

            }


            tenantForm.reset();

        });

    }


    /* =========================
       SEARCH TABLE
    ========================= */

    const searchButton = document.querySelector(".search-btn");

    if (searchButton) {

        searchButton.addEventListener("click", function () {

            const searchInput = document.querySelector(
                ".search-box input"
            );

            if (!searchInput) {
                return;
            }

            const searchValue =
                searchInput.value.toLowerCase().trim();

            const rows = document.querySelectorAll("tbody tr");

            rows.forEach(function (row) {

                const rowText = row.textContent.toLowerCase();

                row.style.display =
                    rowText.includes(searchValue) ? "" : "none";

            });

        });

    }

});





/* =========================
   MOBILE SIDEBAR
========================= */

function toggleSidebar() {

    const sidebar = document.getElementById("sidebar");

    if (sidebar) {

        sidebar.classList.toggle("open");

    }

}


/* =====================================
   OrminOne - Tenant Admin Prototype
   Demo storage: Browser localStorage
===================================== */

function readData(key, fallback = []) {
    try {
        return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
        return fallback;
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function createId(prefix, list) {
    return prefix + "-" + String(list.length + 1).padStart(3, "0");
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

/* Sample data */

if (!localStorage.getItem("orminOrganizations")) {
    saveData("orminOrganizations", [
        {
            id: "ORG-001",
            name: "ABC Technologies",
            code: "ABC001",
            industry: "IT & Software",
            type: "Private Limited",
            email: "admin@abctech.com",
            phone: "9876543210",
            country: "India",
            state: "Telangana",
            address: "Hyderabad",
            status: "Active"
        },
        {
            id: "ORG-002",
            name: "ABC Retail",
            code: "ABC002",
            industry: "Retail",
            type: "Private Limited",
            email: "admin@abcretail.com",
            phone: "9876501234",
            country: "India",
            state: "Andhra Pradesh",
            address: "Vijayawada",
            status: "Active"
        }
    ]);
}

if (!localStorage.getItem("orminBranches")) {
    saveData("orminBranches", [
        {
            id: "BR-001",
            org: "ABC Technologies",
            name: "Hyderabad Head Office",
            code: "ABC-BR-01",
            manager: "Ravi Kumar",
            status: "Active"
        },
        {
            id: "BR-002",
            org: "ABC Technologies",
            name: "Vijayawada Branch",
            code: "ABC-BR-02",
            manager: "Suresh",
            status: "Active"
        },
        {
            id: "BR-003",
            org: "ABC Technologies",
            name: "Bengaluru Branch",
            code: "ABC-BR-03",
            manager: "Kiran",
            status: "Active"
        },
        {
            id: "BR-004",
            org: "ABC Retail",
            name: "Vijayawada Store",
            code: "ABC-RT-01",
            manager: "Priya",
            status: "Active"
        }
    ]);
}

if (!localStorage.getItem("orminDepartments")) {
    saveData("orminDepartments", [
        {
            id: "DEP-001",
            org: "ABC Technologies",
            branch: "Hyderabad Head Office",
            name: "Human Resources",
            code: "HR",
            manager: "Anitha",
            status: "Active"
        },
        {
            id: "DEP-002",
            org: "ABC Technologies",
            branch: "Hyderabad Head Office",
            name: "Information Technology",
            code: "IT",
            manager: "Ramesh",
            status: "Active"
        }
    ]);
}

if (!localStorage.getItem("orminUsers")) {
    saveData("orminUsers", [
        {
            id: "USR-001",
            name: "Ravi Kumar",
            email: "ravi@abctech.com",
            role: "Organization Admin",
            org: "ABC Technologies",
            branch: "Hyderabad Head Office",
            status: "Active"
        },
        {
            id: "USR-002",
            name: "Anitha",
            email: "anitha@abctech.com",
            role: "HR Admin",
            org: "ABC Technologies",
            branch: "Hyderabad Head Office",
            status: "Active"
        },
        {
            id: "USR-003",
            name: "Suresh",
            email: "suresh@abctech.com",
            role: "Branch Admin",
            org: "ABC Technologies",
            branch: "Vijayawada Branch",
            status: "Active"
        }
    ]);
}

/* Organization Management */

function renderOrganizations() {
    const table = document.getElementById("organizationTable");
    if (!table) return;

    const organizations = readData("orminOrganizations");

    table.innerHTML = organizations.map((org, index) => {
        const branches = readData("orminBranches")
            .filter(branch => branch.org === org.name).length;

        const statusClass = org.status === "Active"
            ? "active-status" : "inactive-status";

        return `
            <tr>
                <td>${escapeHTML(org.id)}</td>
                <td>${escapeHTML(org.name)}</td>
                <td>${escapeHTML(org.code)}</td>
                <td>${escapeHTML(org.industry)}</td>
                <td>${branches}</td>
                <td><span class="status ${statusClass}">
                    ${escapeHTML(org.status)}
                </span></td>
                <td>
                    <button class="btn btn-small btn-light"
                        onclick="viewOrganization(${index})">View</button>
                    <button class="btn btn-small btn-light"
                        onclick="editOrganization(${index})">Edit</button>
                </td>
            </tr>
        `;
    }).join("");
}

const organizationForm = document.getElementById("organizationForm");

if (organizationForm) {
    organizationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const organizations = readData("orminOrganizations");
        const editIndex = document.getElementById("editIndex").value;

        const record = {
            id: editIndex === "" ? createId("ORG", organizations) :
                organizations[Number(editIndex)].id,
            name: document.getElementById("orgName").value.trim(),
            code: document.getElementById("orgCode").value.trim(),
            industry: document.getElementById("orgIndustry").value,
            type: document.getElementById("orgType").value,
            email: document.getElementById("orgEmail").value.trim(),
            phone: document.getElementById("orgPhone").value.trim(),
            country: document.getElementById("orgCountry").value,
            state: document.getElementById("orgState").value,
            address: document.getElementById("orgAddress").value,
            status: "Active"
        };

        const duplicate = organizations.some((item, index) =>
            item.code.toLowerCase() === record.code.toLowerCase() &&
            String(index) !== editIndex
        );

        if (duplicate) {
            alert("Organization code already exists.");
            return;
        }

        if (editIndex === "") {
            organizations.push(record);
            alert("Organization created successfully.");
        } else {
            organizations[Number(editIndex)] = record;
            alert("Organization updated successfully.");
        }

        saveData("orminOrganizations", organizations);
        organizationForm.reset();
        document.getElementById("editIndex").value = "";
        document.getElementById("formHeading").textContent =
            "Create New Organization";

        renderOrganizations();
    });

    renderOrganizations();
}

function editOrganization(index) {
    const organizations = readData("orminOrganizations");
    const org = organizations[index];
    if (!org) return;

    document.getElementById("editIndex").value = index;
    document.getElementById("orgName").value = org.name;
    document.getElementById("orgCode").value = org.code;
    document.getElementById("orgIndustry").value = org.industry;
    document.getElementById("orgType").value = org.type;
    document.getElementById("orgEmail").value = org.email;
    document.getElementById("orgPhone").value = org.phone;
    document.getElementById("orgCountry").value = org.country;
    document.getElementById("orgState").value = org.state;
    document.getElementById("orgAddress").value = org.address;
    document.getElementById("formHeading").textContent =
        "Edit Organization";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function viewOrganization(index) {
    const org = readData("orminOrganizations")[index];
    if (!org) return;

    const panel = document.getElementById("organizationDetails");
    const content = document.getElementById("organizationDetailsContent");

    content.innerHTML = `
        <div class="form-grid">
            <p><b>Organization ID:</b> ${escapeHTML(org.id)}</p>
            <p><b>Name:</b> ${escapeHTML(org.name)}</p>
            <p><b>Code:</b> ${escapeHTML(org.code)}</p>
            <p><b>Industry:</b> ${escapeHTML(org.industry)}</p>
            <p><b>Business Type:</b> ${escapeHTML(org.type)}</p>
            <p><b>Email:</b> ${escapeHTML(org.email)}</p>
            <p><b>Phone:</b> ${escapeHTML(org.phone)}</p>
            <p><b>Country:</b> ${escapeHTML(org.country)}</p>
            <p><b>State:</b> ${escapeHTML(org.state)}</p>
            <p><b>Address:</b> ${escapeHTML(org.address)}</p>
            <p><b>Status:</b> ${escapeHTML(org.status)}</p>
        </div>
    `;

    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth" });
}

function closeOrganizationDetails() {
    const panel = document.getElementById("organizationDetails");
    if (panel) panel.hidden = true;
}

/* Branch Management */

function renderBranches() {
    const table = document.getElementById("branchTable");
    if (!table) return;

    const branches = readData("orminBranches");

    table.innerHTML = branches.map(branch => `
        <tr>
            <td>${escapeHTML(branch.id)}</td>
            <td>${escapeHTML(branch.org)}</td>
            <td>${escapeHTML(branch.name)}</td>
            <td>${escapeHTML(branch.code)}</td>
            <td>${escapeHTML(branch.manager)}</td>
            <td><span class="status active-status">${escapeHTML(branch.status)}</span></td>
            <td>${escapeHTML(branch.type || "Branch Office")}</td>
        </tr>
    `).join("");

    const count = document.getElementById("branchCount");
    if (count) count.textContent = branches.length;
}

const branchForm = document.getElementById("branchForm");

if (branchForm) {
    branchForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const branches = readData("orminBranches");
        const code = document.getElementById("branchCode").value.trim();

        if (branches.some(branch =>
            branch.code.toLowerCase() === code.toLowerCase()
        )) {
            alert("Branch code already exists.");
            return;
        }

        branches.push({
            id: createId("BR", branches),
            org: document.getElementById("branchOrg").value,
            name: document.getElementById("branchName").value.trim(),
            code: code,
            type: document.getElementById("branchType").value,
            email: document.getElementById("branchEmail").value,
            phone: document.getElementById("branchPhone").value,
            manager: document.getElementById("branchManager").value,
            workingDays: document.getElementById("branchDays").value,
            state: document.getElementById("branchState").value,
            city: document.getElementById("branchCity").value,
            address: document.getElementById("branchAddress").value,
            status: "Active"
        });

        saveData("orminBranches", branches);
        branchForm.reset();
        renderBranches();
        alert("Branch created successfully.");
    });

    renderBranches();
}

/* Department Management */

function renderDepartments() {
    const table = document.getElementById("departmentTable");
    if (!table) return;

    table.innerHTML = readData("orminDepartments").map(department => `
        <tr>
            <td>${escapeHTML(department.id)}</td>
            <td>${escapeHTML(department.org)}</td>
            <td>${escapeHTML(department.branch)}</td>
            <td>${escapeHTML(department.name)}</td>
            <td>${escapeHTML(department.code)}</td>
            <td>${escapeHTML(department.manager)}</td>
            <td><span class="status active-status">${escapeHTML(department.status)}</span></td>
        </tr>
    `).join("");
}

const departmentForm = document.getElementById("departmentForm");

if (departmentForm) {
    departmentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const departments = readData("orminDepartments");
        const code = document.getElementById("departmentCode").value.trim();

        if (departments.some(item =>
            item.code.toLowerCase() === code.toLowerCase() &&
            item.branch === document.getElementById("departmentBranch").value
        )) {
            alert("This department code already exists in the selected branch.");
            return;
        }

        departments.push({
            id: createId("DEP", departments),
            org: document.getElementById("departmentOrg").value,
            branch: document.getElementById("departmentBranch").value,
            name: document.getElementById("departmentName").value.trim(),
            code: code,
            manager: document.getElementById("departmentManager").value,
            email: document.getElementById("departmentEmail").value,
            status: document.getElementById("departmentStatus").value
        });

        saveData("orminDepartments", departments);
        departmentForm.reset();
        renderDepartments();
        alert("Department created successfully.");
    });

    renderDepartments();
}

/* Users and Roles */

const rolePermissions = {
    "Organization Admin":
        "Manage assigned organization, branches, departments and organization users.",
    "Branch Admin":
        "Manage assigned branch employees, attendance, leave and branch operations.",
    "HR Admin":
        "Manage designations, employee records, recruitment, attendance, leave and HR workflows.",
    "Finance Admin":
        "Manage finance operations, expenses, payroll finance and financial reports.",
    "Department Manager":
        "Manage assigned department employees, tasks and department approvals.",
    "Team Leader":
        "Manage team assignments, task progress and team reviews.",
    "Employee":
        "Access own attendance, leave, payroll, tasks, documents and requests."
};

const userRole = document.getElementById("userRole");

if (userRole) {
    userRole.addEventListener("change", function () {
        const preview = document.getElementById("permissionPreview");
        preview.textContent = rolePermissions[this.value] ||
            "Select a role to view its default permission scope.";
    });
}

function renderUsers() {
    const table = document.getElementById("userTable");
    if (!table) return;

    table.innerHTML = readData("orminUsers").map(user => `
        <tr>
            <td>${escapeHTML(user.id)}</td>
            <td>${escapeHTML(user.name)}</td>
            <td>${escapeHTML(user.email)}</td>
            <td>${escapeHTML(user.role)}</td>
            <td>${escapeHTML(user.org)}</td>
            <td>${escapeHTML(user.branch || "-")}</td>
            <td><span class="status active-status">${escapeHTML(user.status)}</span></td>
        </tr>
    `).join("");
}

const userForm = document.getElementById("userForm");

if (userForm) {
    userForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const users = readData("orminUsers");
        const email = document.getElementById("userEmail").value.trim();

        if (users.some(user =>
            user.email.toLowerCase() === email.toLowerCase()
        )) {
            alert("This email already has a user account.");
            return;
        }

        users.push({
            id: createId("USR", users),
            name: document.getElementById("userName").value.trim(),
            email: email,
            phone: document.getElementById("userPhone").value,
            role: document.getElementById("userRole").value,
            org: document.getElementById("userOrg").value,
            branch: document.getElementById("userBranch").value,
            department: document.getElementById("userDepartment").value,
            status: document.getElementById("userStatus").value
        });

        saveData("orminUsers", users);
        userForm.reset();

        const preview = document.getElementById("permissionPreview");
        if (preview) preview.textContent =
            "Select a role to view its default permission scope.";

        renderUsers();
        alert("User created successfully (demo).");
    });

    renderUsers();
}

/* Dashboard counts */

function updateDashboard() {
    const organizations = readData("orminOrganizations");
    const branches = readData("orminBranches");

    const orgCount = document.getElementById("totalOrganizations");
    const branchCount = document.getElementById("totalBranches");

    if (orgCount) orgCount.textContent = organizations.length;
    if (branchCount) branchCount.textContent = branches.length;

    const dashboardTable = document.getElementById("dashboardOrganizations");

    if (dashboardTable) {
        dashboardTable.innerHTML = organizations.map(org => {
            const branchTotal = branches.filter(
                branch => branch.org === org.name
            ).length;

            return `
                <tr>
                    <td>${escapeHTML(org.name)}</td>
                    <td>${escapeHTML(org.code)}</td>
                    <td>${branchTotal}</td>
                    <td><span class="status active-status">${escapeHTML(org.status)}</span></td>
                    <td><a href="organizations.html">View</a></td>
                </tr>
            `;
        }).join("");
    }
}

/* Table search */

function addTableSearch(inputId, tableId) {
    const input = document.getElementById(inputId);
    const table = document.getElementById(tableId);

    if (!input || !table) return;

    input.addEventListener("input", function () {
        const searchText = this.value.toLowerCase();

        table.querySelectorAll("tr").forEach(row => {
            row.style.display = row.textContent.toLowerCase()
                .includes(searchText) ? "" : "none";
        });
    });
}

addTableSearch("orgSearch", "organizationTable");
addTableSearch("branchSearch", "branchTable");
addTableSearch("departmentSearch", "departmentTable");
addTableSearch("userSearch", "userTable");

/* Module request demo */

function requestModule(moduleName) {
    const requests = readData("orminModuleRequests");

    requests.push({
        module: moduleName,
        requestedOn: new Date().toLocaleDateString(),
        status: "Pending"
    });

    saveData("orminModuleRequests", requests);
    alert(moduleName + " request submitted to Super Admin (demo).");
}


/* Populate Organization and Branch dropdowns */

function populateTenantDropdowns() {
    const organizations = readData("orminOrganizations");
    const branches = readData("orminBranches");

    const organizationDropdowns = [
        "branchOrg",
        "departmentOrg",
        "userOrg"
    ];

    organizationDropdowns.forEach(id => {
        const select = document.getElementById(id);
        if (!select) return;

        const currentValue = select.value;

        select.innerHTML =
            '<option value="">Select Organization</option>' +
            organizations.map(org =>
                `<option value="${escapeHTML(org.name)}">
                    ${escapeHTML(org.name)}
                </option>`
            ).join("");

        select.value = currentValue;
    });

    const branchDropdowns = [
        "departmentBranch",
        "userBranch"
    ];

    branchDropdowns.forEach(id => {
        const select = document.getElementById(id);
        if (!select) return;

        const currentValue = select.value;

        select.innerHTML =
            '<option value="">Select Branch</option>' +
            branches.map(branch =>
                `<option value="${escapeHTML(branch.name)}">
                    ${escapeHTML(branch.name)}
                </option>`
            ).join("");

        select.value = currentValue;
    });
}

populateTenantDropdowns();


/* Start dashboard counts */

updateDashboard();


