const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Fermer le menu"
                : "Ouvrir le menu"
        );

        document.body.classList.toggle(
            "menu-open",
            isOpen
        );
    });


    /* Fermer après clic sur un lien */

    const menuLinks = mainNav.querySelectorAll("a");

    menuLinks.forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Ouvrir le menu"
            );

            document.body.classList.remove(
                "menu-open"
            );
        });

    });


    /* Fermer avec Escape */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            mainNav.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            document.body.classList.remove(
                "menu-open"
            );
        }

    });

}