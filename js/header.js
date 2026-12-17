document.addEventListener("DOMContentLoaded", () => {

    /*
    ========================================
    DICINA — HEADER
    ========================================
    */

    const header = document.querySelector(".header");

    if (!header) {
        return;
    }


    /*
    ----------------------------------------
    Header au scroll
    ----------------------------------------
    */

    const updateHeader = () => {

        if (window.scrollY > 30) {

            header.classList.add("header-scrolled");

        } else {

            header.classList.remove("header-scrolled");

        }

    };


    updateHeader();

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );


    /*
    ----------------------------------------
    Lien de navigation actif
    ----------------------------------------
    */

    const currentPage = window.location.pathname;

    const navLinks = header.querySelectorAll(
        ".navbar a"
    );

    navLinks.forEach((link) => {

        const href = link.getAttribute("href");

        if (!href || href === "#") {
            return;
        }

        const linkUrl = new URL(
            href,
            window.location.href
        );

        if (
            linkUrl.pathname === currentPage ||
            (
                linkUrl.pathname.endsWith("/") &&
                `${linkUrl.pathname}index.html` === currentPage
            )
        ) {

            link.classList.add("active");
            link.setAttribute("aria-current", "page");

        }

    });

});