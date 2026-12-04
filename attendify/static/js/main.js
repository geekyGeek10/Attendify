"use strict";
const $ = (s) => document.querySelector(s);
function initIcons() {
  if (window.lucide) window.lucide.createIcons();
}
function sidebar(open) {
  const mobile = matchMedia("(max-width:760px)").matches;
  document.body.classList.toggle("sidebar-open", mobile && open);
  document.body.classList.toggle("sidebar-hidden", !mobile && !open);
  if ($("#overlay")) $("#overlay").hidden = !(mobile && open);
  if ($("#menu")) $("#menu").setAttribute("aria-expanded", String(open));
  const side = $("#sidebar");
  if (side) side.inert = !open;
}
document.addEventListener("DOMContentLoaded", () => {
  initIcons();
  const mq = matchMedia("(max-width:760px)");
  sidebar(!mq.matches);
  mq.addEventListener("change", () => sidebar(!mq.matches));
  $("#menu")?.addEventListener("click", () =>
    sidebar(
      mq.matches
        ? !document.body.classList.contains("sidebar-open")
        : document.body.classList.contains("sidebar-hidden"),
    ),
  );
  $("#overlay")?.addEventListener("click", () => sidebar(false));
  document.querySelectorAll(".sidebar nav a").forEach((a) =>
    a.addEventListener("click", () => {
      if (mq.matches) sidebar(false);
      if (
        a.hash &&
        !a.hasAttribute("data-theme") &&
        !a.hasAttribute("data-profile")
      ) {
        document
          .querySelectorAll(".sidebar nav .active")
          .forEach((n) => n.classList.remove("active"));
        a.classList.add("active");
      }
    }),
  );
  document.querySelectorAll("button[data-theme]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.preventDefault();
      console.log("Theme triggered by:", e.currentTarget);
      const theme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = theme;
      try {
        localStorage.setItem("attendify-theme", theme);
      } catch (e) {}
      document.dispatchEvent(new Event("themechange"));
    }),
  );
  if ($("#today"))
    $("#today").textContent = new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeZone: "Asia/Kathmandu",
    }).format(new Date());
  document.querySelector("[data-profile]")?.addEventListener("click", (e) => {
    e.preventDefault();
    $("#profile").open = true;
    $("#profile summary").focus();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document
        .querySelectorAll("details[open]")
        .forEach((d) => (d.open = false));
      if (mq.matches && document.body.classList.contains("sidebar-open")) {
        sidebar(false);
        $("#menu")?.focus();
      }
    }
  });
  document.addEventListener("click", (e) =>
    document.querySelectorAll("details[open]").forEach((d) => {
      if (!d.contains(e.target) && !e.target.closest("[data-profile]"))
        d.open = false;
    }),
  );
  $("#password-toggle")?.addEventListener("click", () => {
    const p = $("#password");
    p.type = p.type === "password" ? "text" : "password";
    $("#password-toggle").setAttribute(
      "aria-label",
      p.type === "password" ? "Show password" : "Hide password",
    );
  });
  $("#forgot")?.addEventListener(
    "click",
    () =>
      ($("#login-message").textContent =
        "Password recovery will be available when authentication is implemented."),
  );
  $("#login-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    location.assign(e.currentTarget.action);
  });
  const statuses = [...document.querySelectorAll(".student-status")];
  const update = () => {
    if (!statuses.length) return;
    const p = statuses.filter((s) =>
      ["Present", "Late"].includes(s.value),
    ).length;
    $("#present-count").textContent = p;
    $("#pending-count").textContent = statuses.length - p;
  };
  statuses.forEach((s) => s.addEventListener("change", update));
  let active = false;
  $("#session-toggle")?.addEventListener("click", () => {
    active = !active;
    $("#session-state").textContent = active ? "Active (demo)" : "Inactive";
    $("#session-toggle").textContent = active
      ? "End demo session"
      : "Start demo session";
    $("#class-select").disabled = active;
    if (!active)
      statuses.forEach((s) => {
        if (s.value === "Pending") s.value = "Absent";
      });
    update();
    $("#session-message").textContent = active
      ? "Simulated session started. Use the table to mark students."
      : "Demo session ended. Records are not saved.";
  });
  $("#export")?.addEventListener("click", () => {
    const table = $("#attendance-table");
    if (!table) return;
    const csv = [...table.rows]
      .map((r) =>
        [...r.cells]
          .map(
            (c) =>
              '"' +
              (c.querySelector("select")?.value ?? c.innerText)
                .trim()
                .replaceAll('"', '""') +
              '"',
          )
          .join(","),
      )
      .join("\r\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "attendify-demo-attendance.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
});
