document.addEventListener("DOMContentLoaded", () => {

    /*
    ========================================
    DICINA — MAIN JS
    ========================================
    */

    /*
    ----------------------------------------
    Année automatique dans le footer
    ----------------------------------------
    */

    const currentYear = new Date().getFullYear();

    document.querySelectorAll("[data-current-year]").forEach((element) => {
        element.textContent = currentYear;
    });


    /*
    ----------------------------------------
    Liens externes
    ----------------------------------------
    */

    document.querySelectorAll('a[target="_blank"]').forEach((link) => {

        link.setAttribute("rel", "noopener noreferrer");

    });


    /*
    ----------------------------------------
    Images : gestion simple du chargement
    ----------------------------------------
    */

    document.querySelectorAll("img").forEach((image) => {

        image.addEventListener("load", () => {

            image.classList.add("is-loaded");

        });

        /* Image introuvable : on masque l'icône cassée, le cadre reste */
        const markBroken = () => image.classList.add("is-broken");

        image.addEventListener("error", markBroken);

        if (image.complete && image.naturalWidth === 0 && image.getAttribute("src")) {
            markBroken();
        }

    });


    /*
    ----------------------------------------
    Navigation : fermeture avec changement
    de taille d'écran
    ----------------------------------------
    */

    const mainNav = document.getElementById("main-nav");
    const menuToggle = document.getElementById("menu-toggle");

    window.addEventListener("resize", () => {

        if (window.innerWidth > 1000 && mainNav) {

            mainNav.classList.remove("active");

            if (menuToggle) {

                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Ouvrir le menu"
                );

            }

            document.body.classList.remove("menu-open");

        }

    });


    /*
    ----------------------------------------
    Liens internes avec #
    ----------------------------------------
    */

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        link.addEventListener("click", (event) => {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

});