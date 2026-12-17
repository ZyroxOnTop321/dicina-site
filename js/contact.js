document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       HÉBERGEMENT DU FORMULAIRE
       "auto"    : Netlify Forms sur une adresse *.netlify.app, send-mail.php ailleurs
       "netlify" : toujours Netlify Forms (ex. si dicina.fr pointe vers Netlify)
       "php"     : toujours send-mail.php (O2switch, OVH...)
    ========================== */

    const FORM_BACKEND = "auto";

    const useNetlify =
        FORM_BACKEND === "netlify" ||
        (FORM_BACKEND === "auto" && window.location.hostname.endsWith(".netlify.app"));


    const form = document.getElementById("contact-form");
    const placeSelect = document.getElementById("contact-place");
    const subjectSelect = document.getElementById("contact-subject");

    if (!form || !placeSelect || !subjectSelect) {
        return;
    }


    /* =========================
       SUJETS PAR ÉTABLISSEMENT
    ========================== */

    const subjects = {

        ferme: [
            "Demande d'information",
            "Commande",
            "Produit",
            "Disponibilité d'un produit",
            "Visite / découverte de la ferme",
            "Professionnel",
            "Autre"
        ],

        laiterie: [
            "Demande d'information",
            "Commande",
            "Produit laitier",
            "Disponibilité d'un produit",
            "Horaires / accès",
            "Professionnel",
            "Litige / réclamation",
            "Autre"
        ],

        crest: [
            "Demande d'information",
            "Commande",
            "Produit",
            "Disponibilité d'un produit",
            "Horaires / accès",
            "Litige / réclamation",
            "Professionnel",
            "Autre"
        ],

        grillon: [
            "Demande d'information",
            "Commande",
            "Produit",
            "Disponibilité d'un produit",
            "Horaires / accès",
            "Litige / réclamation",
            "Professionnel",
            "Autre"
        ],

        romans: [
            "Demande d'information",
            "Commande",
            "Produit",
            "Disponibilité d'un produit",
            "Horaires / accès",
            "Litige / réclamation",
            "Professionnel",
            "Autre"
        ]

    };


    /* =========================
       CHANGEMENT D'ÉTABLISSEMENT
    ========================== */

    placeSelect.addEventListener("change", () => {

        const selectedPlace = placeSelect.value;
        const availableSubjects = subjects[selectedPlace] || [];

        subjectSelect.innerHTML = "";

        const defaultOption = document.createElement("option");

        defaultOption.value = "";
        defaultOption.textContent =
            "Sélectionnez le sujet de votre demande";

        defaultOption.disabled = true;
        defaultOption.selected = true;

        subjectSelect.appendChild(defaultOption);


        availableSubjects.forEach((subject) => {

            const option = document.createElement("option");

            option.value = subject;
            option.textContent = subject;

            subjectSelect.appendChild(option);

        });


        subjectSelect.disabled = availableSubjects.length === 0;

    });


    /* =========================
       ENVOI DU FORMULAIRE
    ========================== */

    form.addEventListener("submit", async (event) => {

        event.preventDefault();


        const submitButton = form.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = submitButton.innerHTML;


        submitButton.disabled = true;
        submitButton.innerHTML = "Envoi en cours…";


        /* Supprime ancien message */

        const oldMessage = form.querySelector(".form-response");

        if (oldMessage) {
            oldMessage.remove();
        }


        try {

            const formData = new FormData(form);

            let result;

            if (useNetlify) {

                /* Netlify Forms : envoi encodé, réponse HTML (pas de JSON) */

                const response = await fetch("/", {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: new URLSearchParams(formData).toString()
                });

                result = response.ok
                    ? { success: true, message: "Votre demande a bien été envoyée." }
                    : { success: false, message: "Impossible d’envoyer votre demande pour le moment." };

            } else {

                /* Hébergement PHP (O2switch, OVH...) : send-mail.php */

                const response = await fetch("../send-mail.php", {
                    method: "POST",
                    body: formData
                });

                result = await response.json();

            }


            const responseMessage =
                document.createElement("p");

            responseMessage.className =
                "form-response";

            responseMessage.textContent =
                result.message;


            if (result.success) {

                responseMessage.classList.add("success");

                form.insertBefore(
                    responseMessage,
                    submitButton
                );

                form.reset();

                subjectSelect.innerHTML = `
                    <option value="" selected disabled>
                        Choisissez d'abord un établissement
                    </option>
                `;

                subjectSelect.disabled = true;

            } else {

                responseMessage.classList.add("error");

                form.insertBefore(
                    responseMessage,
                    submitButton
                );

            }


        } catch (error) {

            const responseMessage =
                document.createElement("p");

            responseMessage.className =
                "form-response error";

            responseMessage.textContent =
                "Une erreur est survenue. Veuillez réessayer.";

            form.insertBefore(
                responseMessage,
                submitButton
            );

        } finally {

            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;

        }

    });

});