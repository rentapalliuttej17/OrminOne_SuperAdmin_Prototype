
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
