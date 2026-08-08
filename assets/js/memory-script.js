function setSidebarOpen(open) {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;
    sidebar.classList.toggle("show", open);
    document.body.classList.toggle("nav-open", open);

    let backdrop = document.querySelector(".nav-backdrop");
    if (open) {
        if (!backdrop) {
            backdrop = document.createElement("button");
            backdrop.type = "button";
            backdrop.className = "nav-backdrop";
            backdrop.setAttribute("aria-label", "Close menu");
            backdrop.addEventListener("click", () => setSidebarOpen(false));
            document.body.appendChild(backdrop);
        }
    } else if (backdrop) {
        backdrop.remove();
    }
}

function toggleSidebar() {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;
    setSidebarOpen(!sidebar.classList.contains("show"));
}

(function initMobileNav() {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;

    sidebar.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => setSidebarOpen(false));
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
            setSidebarOpen(false);
        }
    });
})();
