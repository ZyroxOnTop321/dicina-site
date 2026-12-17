document.addEventListener("DOMContentLoaded", () => {

    const mapElement = document.getElementById("dicina-map");

    if (!mapElement || typeof L === "undefined") {
        return;
    }

    // Infos pratiques (pour aller à la ligne, utiliser <br>)
    const locations = [
        {
            name: "Maison Dicina",
            city: "Romans-sur-Isère",
            type: "Boucherie",
            coordinates: [45.04715110989932, 5.0488722566972815],
            link: "pages/boucheries/romans.html",
            image: "assets/images/boucheries/romans/boutique.jpg",
            imageAlt: "Façade de la boucherie DICINA à Romans-sur-Isère",
            address: "41 rue Jacquemart<br>26100 Romans-sur-Isère",
            phone: "04 75 48 67 59",
            hours: "Mer, ven, sam : 7h30–12h30, 15h–18h30<br>Jeu, dim : 7h–12h30"
        },
        {
            name: "Boucherie Dicina",
            city: "Crest",
            type: "Boucherie",
            coordinates: [44.733250, 5.011583],
            link: "pages/boucheries/crest.html",
            image: "assets/images/boucheries/crest/boutique.jpg",
            imageAlt: "Boucher au travail à la boucherie DICINA de Crest",
            address: "7 rue Lieutenant Michel Prunet<br>Espace Béranger, 26400 Crest",
            phone: "04 75 57 74 18",
            hours: "Mar–ven : 8h30–12h30, 15h–19h<br>Sam : 8h30–19h non-stop"
        },
        {
            name: "Maison Dicina",
            city: "Grillon",
            type: "Boucherie",
            coordinates: [44.394169, 4.941224],
            link: "pages/boucheries/grillon.html",
            image: "assets/images/boucheries/grillon/boutique.jpg",
            imageAlt: "Vitrine de la boucherie DICINA à Grillon",
            address: "99 route de Valréas<br>84600 Grillon",
            phone: "04 90 41 61 18",
            hours: "Mar–sam : 6h30–18h30 non-stop"
        },
        {
            name: "Laiterie du Mont-Aiguille",
            city: "Clelles",
            type: "Laiterie",
            coordinates: [44.829685, 5.605237],
            link: "pages/laiterie/index.html",
            image: "assets/images/laiterie/boutique.jpg",
            imageAlt: "Boutique de la Laiterie du Mont-Aiguille à Clelles",
            address: "16 ZA La Croizette<br>38930 Clelles",
            phone: "04 76 34 09 47",
            hours: "Tous les jours : 10h–12h30, 14h30–18h"
        }
    ];

    const map = L.map("dicina-map", {
        scrollWheelZoom: false,
        zoomControl: true
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const bounds = [];

    const canHover = window.matchMedia("(hover: hover)").matches;

    // Pendant que la carte se recentre sur une fiche, le survol est ignoré
    // pour ne pas ouvrir la fiche d'un autre point par erreur
    let mapIsMoving = false;
    map.on("movestart", () => { mapIsMoving = true; });
    map.on("moveend", () => { mapIsMoving = false; });

    const markerIcon = L.divIcon({
        className: "dicina-map-marker",
        html: `
            <span class="dicina-map-marker-dot"></span>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -14]
    });

    locations.forEach((location) => {

        const marker = L.marker(
            location.coordinates,
            {
                icon: markerIcon
            }
        ).addTo(map);

        const phone = /\d/.test(location.phone)
            ? `<a href="tel:+33${location.phone.replace(/\s/g, "").slice(1)}">${location.phone}</a>`
            : location.phone;

        // Fiche gérée à la main (plutôt que bindPopup) pour qu'un clic
        // sur le point ne referme pas une fiche déjà ouverte au survol
        const popup = L.popup({
            className: "dicina-leaflet-popup",
            minWidth: 300,
            maxWidth: 300,
            offset: [0, -7]
        }).setLatLng(location.coordinates).setContent(`
            <div class="dicina-popup">
                <img
                    class="dicina-popup-image"
                    src="${location.image}"
                    alt="${location.imageAlt}"
                >

                <div class="dicina-popup-body">
                    <span class="dicina-popup-type">
                        ${location.type}
                    </span>

                    <strong>
                        ${location.name}
                    </strong>

                    <span class="dicina-popup-city">
                        ${location.city}
                    </span>

                    <dl class="dicina-popup-infos">
                        <div>
                            <dt>Adresse</dt>
                            <dd>${location.address}</dd>
                        </div>
                        <div>
                            <dt>Téléphone</dt>
                            <dd>${phone}</dd>
                        </div>
                        <div>
                            <dt>Horaires</dt>
                            <dd>${location.hours}</dd>
                        </div>
                    </dl>

                    <div class="dicina-popup-links">
                        <a
                            href="https://www.google.com/maps/dir/?api=1&amp;destination=${location.coordinates.join(",")}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Itinéraire
                        </a>

                        <a href="${location.link}">
                            Découvrir →
                        </a>
                    </div>
                </div>
            </div>
        `);

        marker.on("click", () => {
            popup.openOn(map);
        });

        // Sur ordinateur, la fiche s'ouvre aussi au survol du point
        if (canHover) {
            marker.on("mouseover", () => {
                if (!mapIsMoving) {
                    popup.openOn(map);
                }
            });
        }

        bounds.push(location.coordinates);
    });

    // La fiche se ferme quand la souris quitte la carte
    if (canHover) {
        mapElement.addEventListener("mouseleave", () => {
            map.closePopup();
        });
    }

    map.fitBounds(bounds, {
        padding: [50, 50]
    });

    setTimeout(() => {
        map.invalidateSize();
    }, 300);
});