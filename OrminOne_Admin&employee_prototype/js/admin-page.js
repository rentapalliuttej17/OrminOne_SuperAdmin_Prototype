/* OmniOne Admin page interactions.
   All page structure, cards, forms and tables are written in the HTML file. */

document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");
    const modal = document.getElementById("recordModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove("show");
        }
    }

    document.getElementById("modalClose")?.addEventListener("click", closeModal);
    document.getElementById("modalCancel")?.addEventListener("click", closeModal);

    modal?.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    const searchInput = document.getElementById("tableSearch");
    const statusFilter = document.getElementById("statusFilter");

    function filterRows() {
        const searchText = (searchInput?.value || "").toLowerCase();
        const selectedStatus = (statusFilter?.value || "").toLowerCase();

        document.querySelectorAll("tbody tr").forEach(function (row) {
            const rowText = row.innerText.toLowerCase();
            const matchesSearch = rowText.includes(searchText);
            const matchesStatus = !selectedStatus || rowText.includes(selectedStatus);
            row.hidden = !(matchesSearch && matchesStatus);
        });
    }

    searchInput?.addEventListener("input", filterRows);
    statusFilter?.addEventListener("change", filterRows);

    document.querySelectorAll("[data-view]").forEach(function (button) {
        button.addEventListener("click", function () {
            const employeeId = button.getAttribute("data-employee-view");

            if (employeeId) {
                const profileTemplate = document.getElementById("profile-" + employeeId);
                if (!profileTemplate) return;

                const row = button.closest("tr");
                const employeeName = row?.cells?.[1]?.innerText || "Employee";
                modalTitle.textContent = "Employee Profile · " + employeeName;
                modalBody.replaceChildren(profileTemplate.content.cloneNode(true));
                modal.querySelector(".modal")?.classList.add("employee-profile-modal");
                modal.classList.add("show");
                return;
            }

            if (window.OmniDetails && window.OmniDetails.open(button, "admin")) {
                return;
            }

            const row = button.closest("tr");
            const headers = Array.from(document.querySelectorAll("thead th"));
            const cells = Array.from(row.querySelectorAll("td"));
            modalTitle.textContent = "Record Details";
            modalBody.innerHTML = cells.slice(0, headers.length - 1).map(function (cell, index) {
                return "<p><strong>" + headers[index].innerText + ":</strong> " + cell.innerText + "</p>";
            }).join("");
            modal.classList.add("show");
        });
    });

    document.querySelectorAll("[data-edit], [data-add]").forEach(function (button) {
        button.addEventListener("click", function () {
            const isAdd = button.hasAttribute("data-add");
            modalTitle.textContent = isAdd ? "Create New Record" : "Edit Record";
            modalBody.innerHTML = isAdd
                ? "<p>This is a front-end prototype form. Connect it to your backend to save real records.</p><label>Record Name</label><input class='search' type='text' placeholder='Enter record name'>"
                : "<p>Selected record is ready for editing. Add module-specific editable fields when connecting the backend.</p>";
            modal.classList.add("show");
        });
    });

    document.getElementById("notificationButton")?.addEventListener("click", function () {
        alert("You are all caught up.");
    });

    document.getElementById("globalSearch")?.addEventListener("keydown", function (event) {
        if (event.key === "Enter" && this.value.trim()) {
            const target = Array.from(document.querySelectorAll(".nav-link")).find(function (link) {
                return link.innerText.toLowerCase().includes(event.target.value.toLowerCase());
            });
            if (target) {
                window.location.href = target.href;
            }
        }
    });

});