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

