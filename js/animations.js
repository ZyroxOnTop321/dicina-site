document.addEventListener("DOMContentLoaded", () => {

    /*
    ========================================
    DICINA — ANIMATIONS
    ========================================
    */

    /*
    ----------------------------------------
    Préparation des éléments
    ----------------------------------------
    */

    const animatedElements = document.querySelectorAll(
        ".section-label, " +
        ".intro-content, " +
        ".intro-image, " +
        ".filiere-card, " +
        ".product-item, " +
        ".shop-card, " +
        ".farm-content, " +
        ".territory-content, " +
        ".territory-image, " +
        ".news-card, " +
        ".final-cta-content, " +
        ".page-hero-content, " +
        ".knowhow-block, " +
        ".products-intro, " +
        ".product-category, " +
        ".product-feature, " +
        ".butchery-card, " +
        ".butcheries-story, " +
        ".dairy-process-card, " +
        ".dairy-products, " +
        ".dairy-territory, " +
        ".dairy-shop, " +
        ".history-story, " +
        ".history-timeline-item, " +
        ".history-philosophy, " +
        ".news-feature-card, " +
        ".news-article, " +
        ".recipe-feature-card, " +
        ".recipe-card, " +
        ".pro-service-card, " +
        ".pro-products, " +
        ".pro-target, " +
        ".contact-place, " +
        ".contact-shop-card, " +
        ".contact-dairy, " +
        ".contact-pro, " +
        ".contact-form"
    );


    /*
    ----------------------------------------
    Accessibilité
    ----------------------------------------
    */

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (prefersReducedMotion) {

        animatedElements.forEach((element) => {
            element.classList.add("is-visible");
        });

        return;

    }


    /*
    ----------------------------------------
    État initial
    ----------------------------------------
    */

    animatedElements.forEach((element) => {
        element.classList.add("reveal");
    });


    /*
    ----------------------------------------
    Observer
    ----------------------------------------
    */

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("is-visible");

                observerInstance.unobserve(entry.target);

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -50px 0px"
        }
    );


    animatedElements.forEach((element) => {
        observer.observe(element);
    });


    /*
    ----------------------------------------
    Décalage progressif des cartes
    ----------------------------------------
    */

    document.querySelectorAll(
        ".filiere-grid, " +
        ".products-grid, " +
        ".news-grid, " +
        ".butcheries-grid, " +
        ".shop-products-grid, " +
        ".other-shops-grid, " +
        ".recipes-grid, " +
        ".pro-services-grid, " +
        ".pro-targets-grid, " +
        ".contact-butchery-grid"
    ).forEach((grid) => {

        const items = grid.children;

        Array.from(items).forEach((item, index) => {

            item.style.setProperty(
                "--reveal-delay",
                `${Math.min(index * 80, 320)}ms`
            );

        });

    });

});