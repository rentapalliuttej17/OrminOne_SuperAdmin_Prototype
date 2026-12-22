
/* ==========================================
   OrminOne - Organization Users & Roles
   Front-end demonstration only
========================================== */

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
       TENANT FORM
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

                plan: formData.get("plan")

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
                    "Tenant created successfully. Tenant ID: " + tenant.id;

                message.style.color = "green";

            }


            tenantForm.reset();

            renderTenantTable();

        });

    }


    /* =========================
       ORGANIZATION FORM
    ========================= */

    const organizationForm =
        document.getElementById("organizationForm");


    if (organizationForm) {

        organizationForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const formData = new FormData(organizationForm);

            const organization = {

                organizationName: formData.get("organizationName"),

                legalName: formData.get("legalName"),

                industry: formData.get("industry"),

                email: formData.get("email"),

                phone: formData.get("phone"),

                currency: formData.get("currency"),

                financialYear: formData.get("financialYear")

            };


            localStorage.setItem(
                "orminoneOrganization",
                JSON.stringify(organization)
            );


            const message =
                document.getElementById("organizationMessage");


            if (message) {

                message.textContent =
                    "Organization details saved successfully.";

                message.style.color = "green";

            }

        });

    }


    renderTenantTable();

});


/* =========================
   TENANT TABLE
========================= */

function renderTenantTable() {

    const tableBody =
        document.querySelector("#tenantTable tbody");


    if (!tableBody) {
        return;
    }


    const tenants = JSON.parse(
        localStorage.getItem("orminoneTenants") || "[]"
    );


    tenants.forEach(function (tenant) {

        const row = document.createElement("tr");


        const values = [

            tenant.id,

            tenant.tenantName,

            tenant.industry,

            tenant.plan,

            "Created"

        ];


        values.forEach(function (value) {

            const cell = document.createElement("td");

            cell.textContent = value || "";

            row.appendChild(cell);

        });


        tableBody.appendChild(row);

    });

}


/* =========================
   MOBILE SIDEBAR
========================= */

function toggleSidebar() {

    const sidebar = document.getElementById("sidebar");

    if (sidebar) {

        sidebar.classList.toggle("open");

    }

}



function getRecords(key, fallback = []) {
    try {
        return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
        return fallback;
    }
}

function setRecords(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

/* Branch master data */

const branchMaster = [
    {
        id: "BR-001",
        name: "Hyderabad Head Office",
        location: "Madhapur, Hyderabad",
        departments: 6,
        employees: 100
    },
    {
        id: "BR-002",
        name: "Vijayawada Branch",
        location: "Benz Circle, Vijayawada",
        departments: 4,
        employees: 65
    },
    {
        id: "BR-003",
        name: "Bengaluru Branch",
        location: "Whitefield, Bengaluru",
        departments: 5,
        employees: 85
    }
];

/* Screen names from your permission table */

const permissionScreens = [
    "overview",
    "my-attendance",
    "attendance-records",
    "regularization",
    "shift-management",
    "attendance-policies",
    "biometric-devices",
    "face-enrollment",
    "geofence-locations",
    "leave-balance",
    "apply-leave",
    "leave-approvals",
    "leave-types-policies",
    "holiday-calendar",
    "reports-analytics",
    "payroll-handover",
    "audit-history"
];

/* Default screen access based on the supplied matrix */

const defaultRoleAccess = {
    Employee: [
        "overview",
        "my-attendance",
        "regularization",
        "face-enrollment",
        "leave-balance",
        "apply-leave",
        "holiday-calendar"
    ],

    Manager: [
        "overview",
        "my-attendance",
        "regularization",
        "leave-balance",
        "apply-leave",
        "leave-approvals",
        "holiday-calendar"
    ],

    HR: [
        ...permissionScreens
    ],

    Admin: [
        ...permissionScreens
    ]
};

function defaultPermissionObject(roleName) {
    const allowedScreens = defaultRoleAccess[roleName] || [];

    const permissions = {};

    permissionScreens.forEach(screen => {
        permissions[screen] = {
            view: allowedScreens.includes(screen),
            create: false,
            edit: false,
            delete: false,
            approve: false,
            export: false
        };
    });

    return permissions;
}

/* Initialize demo records */

if (!localStorage.getItem("orgRoles")) {
    const defaultRoles = ["Employee", "Manager", "HR", "Admin"];

    setRecords("orgRoles", defaultRoles.map((name, index) => ({
        id: "ROL-00" + (index + 1),
        name,
        code: name.toUpperCase(),
        category: "Default",
        description: name + " default role",
        status: "Active",
        permissions: defaultPermissionObject(name),
        isDefault: true
    })));
}

if (!localStorage.getItem("orgUsers")) {
    setRecords("orgUsers", [
        {
            id: "USR-001",
            employeeId: "EMP-001",
            name: "Ravi Kumar",
            email: "ravi@abctech.com",
            phone: "9876543210",
            organization: "ABC Technologies",
            branch: "BR-001",
            department: "IT",
            designation: "IT Manager",
            reportingManager: "",
            username: "ravi.kumar",
            role: "Manager",
            status: "Active",
            loginAccess: "Enabled"
        },
        {
            id: "USR-002",
            employeeId: "EMP-002",
            name: "Anitha",
            email: "anitha@abctech.com",
            phone: "9876543211",
            organization: "ABC Technologies",
            branch: "BR-001",
            department: "HR",
            designation: "HR Executive",
            reportingManager: "Ravi Kumar",
            username: "anitha.hr",
            role: "HR",
            status: "Active",
            loginAccess: "Enabled"
        },
        {
            id: "USR-003",
            employeeId: "EMP-003",
            name: "Suresh Reddy",
            email: "suresh@abctech.com",
            phone: "9876543212",
            organization: "ABC Technologies",
            branch: "BR-002",
            department: "Operations",
            designation: "Branch Manager",
            reportingManager: "",
            username: "suresh",
            role: "Admin",
            status: "Active",
            loginAccess: "Enabled"
        },
        {
            id: "USR-004",
            employeeId: "EMP-004",
            name: "Priya",
            email: "priya@abctech.com",
            phone: "9876543213",
            organization: "ABC Technologies",
            branch: "BR-003",
            department: "Finance",
            designation: "Accountant",
            reportingManager: "Suresh Reddy",
            username: "priya.finance",
            role: "Employee",
            status: "Inactive",
            loginAccess: "Disabled"
        }
    ]);
}

/* Get branch details */

function branchName(branchId) {
    const branch = branchMaster.find(item => item.id === branchId);
    return branch ? branch.name : "-";
}

function branchLocation(branchId) {
    const branch = branchMaster.find(item => item.id === branchId);
    return branch ? branch.location : "-";
}

/* USERS PAGE */

function toggleUserForm() {
    const panel = document.getElementById("createUserPanel");
    if (!panel) return;

    panel.hidden = !panel.hidden;

    if (!panel.hidden) {
        populateUserRoleDropdown();
        panel.scrollIntoView({ behavior: "smooth" });
    }
}

function populateUserRoleDropdown() {
    const select = document.getElementById("assignedRole");
    if (!select) return;

    const currentValue = select.value;
    const roles = getRecords("orgRoles");

    select.innerHTML =
        '<option value="">Select Role</option>' +
        roles.filter(role => role.status === "Active").map(role =>
            `<option value="${safeText(role.name)}">
                ${safeText(role.name)}
            </option>`
        ).join("");

    select.value = currentValue;
}

function renderUsers(branchFilter = "") {
    const table = document.getElementById("usersTableBody");
    if (!table) return;

    const users = getRecords("orgUsers");

    const filteredUsers = users.filter(user =>
        !branchFilter || user.branch === branchFilter
    );

    table.innerHTML = filteredUsers.map(user => `
        <tr>
            <td>${safeText(user.id)}</td>
            <td>${safeText(user.employeeId)}</td>
            <td>${safeText(user.name)}</td>
            <td>${safeText(branchName(user.branch))}</td>
            <td>${safeText(user.department)}</td>
            <td>${safeText(user.role)}</td>
            <td>
                <span class="status ${
                    user.loginAccess === "Enabled"
                    ? "active-status" : "inactive-status"
                }">
                    ${safeText(user.loginAccess)}
                </span>
            </td>
            <td>
                <button class="btn btn-small btn-light"
                    onclick="viewUser('${safeText(user.id)}')">
                    View
                </button>
                <button class="btn btn-small btn-light"
                    onclick="editUser('${safeText(user.id)}')">
                    Edit
                </button>
            </td>
        </tr>
    `).join("");

    updateUserCounts(users);
}

function updateUserCounts(users) {
    const active = users.filter(user =>
        user.status === "Active" &&
        user.loginAccess === "Enabled"
    ).length;

    const inactive = users.length - active;

    const activeElement = document.getElementById("activeUserCount");
    const inactiveElement = document.getElementById("inactiveUserCount");

    if (activeElement) activeElement.textContent = active;
    if (inactiveElement) inactiveElement.textContent = inactive;
}

function renderBranchOverview() {
    const table = document.getElementById("branchOverviewTable");
    if (!table) return;

    const users = getRecords("orgUsers");

    table.innerHTML = branchMaster.map(branch => {
        const branchUsers = users.filter(user =>
            user.branch === branch.id
        );

        const activeUsers = branchUsers.filter(user =>
            user.status === "Active" &&
            user.loginAccess === "Enabled"
        ).length;

        return `
            <tr>
                <td>${safeText(branch.id)}</td>
                <td>${safeText(branch.name)}</td>
                <td>${safeText(branch.location)}</td>
                <td>${branch.departments}</td>
                <td>${branch.employees}</td>
                <td>${activeUsers}</td>
                <td>
                    <button class="btn btn-small btn-light"
                        onclick="filterBranch('${branch.id}')">
                        View Users
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}

function filterBranch(branchId) {
    const filter = document.getElementById("branchFilter");
    if (filter) {
        filter.value = branchId;
        renderUsers(branchId);
    }
}

const createUserForm = document.getElementById("createUserForm");

if (createUserForm) {
    createUserForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const users = getRecords("orgUsers");
        const editingId = document.getElementById("editingUserId").value;

        const email = document.getElementById("employeeEmail")
            .value.trim().toLowerCase();

        const username = document.getElementById("loginUsername")
            .value.trim().toLowerCase();

        const duplicate = users.some(user =>
            user.id !== editingId &&
            (user.email.toLowerCase() === email ||
             user.username.toLowerCase() === username ||
             user.employeeId.toLowerCase() ===
             document.getElementById("employeeId").value.trim().toLowerCase())
        );

        if (duplicate) {
            alert("Employee ID, email or username already exists.");
            return;
        }

        const record = {
            id: editingId || "USR-" + String(users.length + 1).padStart(3, "0"),
            employeeId: document.getElementById("employeeId").value.trim(),
            name: document.getElementById("employeeName").value.trim(),
            email,
            phone: document.getElementById("employeePhone").value.trim(),
            organization: document.getElementById("employeeOrganization").value,
            branch: document.getElementById("employeeBranch").value,
            department: document.getElementById("employeeDepartment").value,
            designation: document.getElementById("employeeDesignation").value,
            reportingManager: document.getElementById("reportingManager").value,
            username,
            role: document.getElementById("assignedRole").value,
            status: document.getElementById("accountStatus").value,
            loginAccess: document.getElementById("loginAccess").value
        };

        if (editingId) {
            const index = users.findIndex(user => user.id === editingId);
            if (index !== -1) users[index] = record;
        } else {
            users.push(record);
        }

        setRecords("orgUsers", users);

        createUserForm.reset();
        document.getElementById("editingUserId").value = "";
        document.getElementById("userFormTitle").textContent =
            "Create New User";

        document.getElementById("createUserPanel").hidden = true;

        renderUsers();
        renderBranchOverview();

        alert(editingId
            ? "User updated successfully (demo)."
            : "User created successfully (demo)."
        );
    });
}

function viewUser(userId) {
    const user = getRecords("orgUsers")
        .find(item => item.id === userId);

    if (!user) return;

    const panel = document.getElementById("userDetailsPanel");
    const content = document.getElementById("userDetailsContent");

    content.innerHTML = `
        <div class="details-grid">
            <p><b>User ID:</b> ${safeText(user.id)}</p>
            <p><b>Employee ID:</b> ${safeText(user.employeeId)}</p>
            <p><b>Name:</b> ${safeText(user.name)}</p>
            <p><b>Email:</b> ${safeText(user.email)}</p>
            <p><b>Phone:</b> ${safeText(user.phone)}</p>
            <p><b>Organization:</b> ${safeText(user.organization)}</p>
            <p><b>Branch:</b> ${safeText(branchName(user.branch))}</p>
            <p><b>Branch Location:</b> ${safeText(branchLocation(user.branch))}</p>
            <p><b>Department:</b> ${safeText(user.department)}</p>
            <p><b>Designation:</b> ${safeText(user.designation)}</p>
            <p><b>Reporting Manager:</b> ${safeText(user.reportingManager)}</p>
            <p><b>Username:</b> ${safeText(user.username)}</p>
            <p><b>Assigned Role:</b> ${safeText(user.role)}</p>
            <p><b>Account Status:</b> ${safeText(user.status)}</p>
            <p><b>Login Access:</b> ${safeText(user.loginAccess)}</p>
        </div>
    `;

    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth" });
}

function closeUserDetails() {
    const panel = document.getElementById("userDetailsPanel");
    if (panel) panel.hidden = true;
}

function editUser(userId) {
    const user = getRecords("orgUsers")
        .find(item => item.id === userId);

    if (!user) return;

    toggleUserForm();
    populateUserRoleDropdown();

    document.getElementById("editingUserId").value = user.id;
    document.getElementById("employeeId").value = user.employeeId;
    document.getElementById("employeeName").value = user.name;
    document.getElementById("employeeEmail").value = user.email;
    document.getElementById("employeePhone").value = user.phone;
    document.getElementById("employeeOrganization").value = user.organization;
    document.getElementById("employeeBranch").value = user.branch;
    document.getElementById("employeeDepartment").value = user.department;
    document.getElementById("employeeDesignation").value = user.designation;
    document.getElementById("reportingManager").value = user.reportingManager;
    document.getElementById("loginUsername").value = user.username;
    document.getElementById("assignedRole").value = user.role;
    document.getElementById("accountStatus").value = user.status;
    document.getElementById("loginAccess").value = user.loginAccess;

    document.getElementById("userFormTitle").textContent = "Edit User";
}

const branchFilter = document.getElementById("branchFilter");

if (branchFilter) {
    branchFilter.addEventListener("change", function () {
        renderUsers(this.value);
    });
}

const userSearch = document.getElementById("userSearch");

if (userSearch) {
    userSearch.addEventListener("input", function () {
        const term = this.value.toLowerCase();

        document.querySelectorAll("#usersTableBody tr").forEach(row => {
            row.style.display = row.textContent.toLowerCase()
                .includes(term) ? "" : "none";
        });
    });
}

/* ROLES PAGE */

function toggleRoleForm() {
    const panel = document.getElementById("createRolePanel");
    if (!panel) return;

    panel.hidden = !panel.hidden;

    if (!panel.hidden) {
        panel.scrollIntoView({ behavior: "smooth" });
    }
}

function readPermissionForm() {
    const permissions = {};

    document.querySelectorAll("#permissionTableBody tr[data-screen]")
        .forEach(row => {
            const screen = row.dataset.screen;
            permissions[screen] = {};

            row.querySelectorAll("input[data-action]").forEach(input => {
                permissions[screen][input.dataset.action] = input.checked;
            });
        });

    return permissions;
}

function fillPermissionForm(permissions) {
    document.querySelectorAll("#permissionTableBody tr[data-screen]")
        .forEach(row => {
            const screen = row.dataset.screen;
            const screenPermissions = permissions[screen] || {};

            row.querySelectorAll("input[data-action]").forEach(input => {
                input.checked = Boolean(
                    screenPermissions[input.dataset.action]
                );
            });
        });
}

function setAllRolePermissions(checked) {
    document.querySelectorAll(
        "#permissionTableBody input[type='checkbox']"
    ).forEach(input => {
        input.checked = checked;
    });
}

function renderRoles() {
    const table = document.getElementById("rolesTableBody");
    if (!table) return;

    const roles = getRecords("orgRoles");
    const users = getRecords("orgUsers");

    table.innerHTML = roles.map(role => {
        const assignedCount = users.filter(user =>
            user.role === role.name
        ).length;

        return `
            <tr>
                <td>${safeText(role.id)}</td>
                <td>${safeText(role.name)}</td>
                <td>${role.isDefault ? "Default" : "Custom"}</td>
                <td>${assignedCount}</td>
                <td>
                    <span class="status ${
                        role.status === "Active"
                        ? "active-status" : "inactive-status"
                    }">
                        ${safeText(role.status)}
                    </span>
                </td>
                <td>
                    <button class="btn btn-small btn-light"
                        onclick="viewRole('${safeText(role.id)}')">
                        View
                    </button>
                    <button class="btn btn-small btn-light"
                        onclick="editRole('${safeText(role.id)}')">
                        Edit
                    </button>
                </td>
            </tr>
        `;
    }).join("");

    const total = document.getElementById("totalRoles");
    const custom = document.getElementById("customRoles");
    const assigned = document.getElementById("assignedUsers");

    if (total) total.textContent = roles.length;
    if (custom) custom.textContent =
        roles.filter(role => !role.isDefault).length;
    if (assigned) assigned.textContent = users.length;

    renderRoleAssignments();
}

const createRoleForm = document.getElementById("createRoleForm");

if (createRoleForm) {
    createRoleForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const roles = getRecords("orgRoles");
        const editingId = document.getElementById("editingRoleId").value;

        const name = document.getElementById("roleName").value.trim();
        const code = document.getElementById("roleCode").value.trim();

        const duplicate = roles.some(role =>
            role.id !== editingId &&
            (role.name.toLowerCase() === name.toLowerCase() ||
             role.code.toLowerCase() === code.toLowerCase())
        );

        if (duplicate) {
            alert("Role name or role code already exists.");
            return;
        }

        const existing = roles.find(role => role.id === editingId);

        const role = {
            id: editingId || "ROL-" +
                String(roles.length + 1).padStart(3, "0"),
            name,
            code,
            category: document.getElementById("roleCategory").value,
            description: document.getElementById("roleDescription").value,
            status: document.getElementById("roleStatus").value,
            permissions: readPermissionForm(),
            isDefault: existing ? existing.isDefault : false
        };

        if (editingId) {
            const index = roles.findIndex(item => item.id === editingId);
            roles[index] = role;
        } else {
            roles.push(role);
        }

        setRecords("orgRoles", roles);

        createRoleForm.reset();
        document.getElementById("editingRoleId").value = "";
        document.getElementById("roleFormTitle").textContent =
            "Create New Role";

        setAllRolePermissions(false);
        document.getElementById("createRolePanel").hidden = true;

        renderRoles();

        alert(editingId
            ? "Role permissions updated (demo)."
            : "New role created successfully (demo)."
        );
    });
}

function editRole(roleId) {
    const role = getRecords("orgRoles")
        .find(item => item.id === roleId);

    if (!role) return;

    const panel = document.getElementById("createRolePanel");
    if (panel.hidden) toggleRoleForm();

    document.getElementById("editingRoleId").value = role.id;
    document.getElementById("roleName").value = role.name;
    document.getElementById("roleCode").value = role.code;
    document.getElementById("roleCategory").value = role.category;
    document.getElementById("roleDescription").value = role.description;
    document.getElementById("roleStatus").value = role.status;

    fillPermissionForm(role.permissions);

    document.getElementById("roleFormTitle").textContent =
        "Edit Role & Permissions";
}

function viewRole(roleId) {
    const role = getRecords("orgRoles")
        .find(item => item.id === roleId);

    if (!role) return;

    const allowedScreens = Object.entries(role.permissions)
        .filter(([screen, actions]) => actions.view)
        .map(([screen]) => screen.replaceAll("-", " "));

    alert(
        "Role: " + role.name +
        "\nCategory: " + role.category +
        "\nStatus: " + role.status +
        "\n\nScreens with View access:\n" +
        (allowedScreens.join(", ") || "No screens selected")
    );
}

function renderRoleAssignments() {
    const table = document.getElementById("roleAssignmentTable");
    if (!table) return;

    const users = getRecords("orgUsers");

    table.innerHTML = users.map(user => `
        <tr>
            <td>${safeText(user.employeeId)}</td>
            <td>${safeText(user.name)}</td>
            <td>${safeText(branchName(user.branch))}</td>
            <td>${safeText(user.department)}</td>
            <td>${safeText(user.role)}</td>
            <td>
                <a href="users.html">Manage User</a>
            </td>
        </tr>
    `).join("");
}

/* Initial page rendering */

renderUsers();
renderBranchOverview();
renderRoles();
populateUserRoleDropdown();
