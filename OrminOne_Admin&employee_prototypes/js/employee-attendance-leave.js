/* Small demo interactions for the Employee Attendance & Leave workspace. */
document.addEventListener("DOMContentLoaded", function () {
  const checkOut = document.getElementById("checkOutButton");
  const checkIn = document.getElementById("checkInButton");
  const state = document.getElementById("attendanceState");
  if (checkIn) checkIn.addEventListener("click", function () {
    const now = new Date();
    const time = now.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});
    document.getElementById("checkInTime").textContent = time;
    document.getElementById("dayStatus").textContent = "Present · In Progress";
    state.textContent = "Checked In"; state.className = "pill green";
    checkIn.disabled = true; checkIn.textContent = "✓ Checked In";
    if (checkOut) checkOut.disabled = false;
  });
  if (checkOut) checkOut.addEventListener("click", function () {
    if (checkOut.disabled) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});
    document.getElementById("checkOutTime").textContent = time;
    document.getElementById("attendanceState").textContent = "Checked Out";
    document.getElementById("dayStatus").textContent = "Present · Completed";
    checkOut.disabled = true; checkOut.textContent = "✓ Checked Out";
  });
  const leaveForm = document.getElementById("leaveForm");
  leaveForm?.addEventListener("submit", function (e) {
    e.preventDefault();
    const type = document.getElementById("leaveType").value;
    const from = document.getElementById("leaveFrom").value;
    const to = document.getElementById("leaveTo").value;
    const reason = document.getElementById("leaveReason").value.trim();
    if (to < from) { alert("To Date must be on or after From Date."); return; }
    const id = "LEV-" + (26 + document.querySelectorAll("#leaveRows tr").length);
    const row = document.createElement("tr");
    row.innerHTML = `<td>${id}</td><td>${type}</td><td>${from} – ${to}</td><td><span class="pill amber">Pending</span></td><td><button class="detail-link" type="button" data-cancel>Cancel</button></td>`;
    document.getElementById("leaveRows").prepend(row);
    document.getElementById("pendingCount").textContent = Number(document.getElementById("pendingCount").textContent) + 1;
    leaveForm.reset(); alert("Your leave request has been submitted in this demo.");
  });
  const correctionForm = document.getElementById("correctionForm");
  correctionForm?.addEventListener("submit", function (e) {
    e.preventDefault();
    const date = document.getElementById("correctionDate").value;
    const type = document.getElementById("correctionType").value;
    const reason = document.getElementById("correctionReason").value.trim();
    const id = "ATT-" + String(8 + document.querySelectorAll("#attendanceRows tr").length).padStart(3,"0");
    const row = document.createElement("tr");
    row.innerHTML = `<td>${date}</td><td>Correction</td><td>—</td><td>${type}</td><td><span class="pill amber">Request Submitted</span></td><td><button class="detail-link" type="button" data-view>View</button></td>`;
    document.getElementById("attendanceRows").prepend(row);
    document.getElementById("pendingCount").textContent = Number(document.getElementById("pendingCount").textContent) + 1;
    correctionForm.reset(); alert("Attendance correction request submitted in this demo.");
  });
  document.addEventListener("click", function(e) {
    const cancel = e.target.closest("[data-cancel]");
    if (cancel) {
      const row = cancel.closest("tr");
      if (row && confirm("Cancel this pending leave request?")) { row.remove(); alert("Pending leave request cancelled in this demo."); }
    }
    const view = e.target.closest("#attendanceRows [data-view], #leaveRows [data-view]");
    if (view) {
      const row = view.closest("tr");
      const modal = document.getElementById("recordModal");
      const title = document.getElementById("modalTitle");
      const body = document.getElementById("modalBody");
      title.textContent = "My Record Details";
      body.textContent = Array.from(row.cells).slice(0,-1).map(c=>c.innerText).join(" · ");
      modal?.classList.add("show");
    }
  });
});
