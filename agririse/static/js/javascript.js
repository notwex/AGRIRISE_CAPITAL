
document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("mobileMenuToggle");
    const navbarMenu = document.getElementById("navbarMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!menuToggle || !navbarMenu) return;

    // Open and close mobile menu
    menuToggle.addEventListener("click", function () {
        const isOpen = navbarMenu.classList.toggle("show");

        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu after selecting a link
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navbarMenu.classList.remove("show");
            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");

            navLinks.forEach(item => item.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
        if (
            !navbarMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navbarMenu.classList.remove("show");
            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    // Close mobile menu when resizing to desktop
    window.addEventListener("resize", function () {
        if (window.innerWidth > 760) {
            navbarMenu.classList.remove("show");
            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
});
