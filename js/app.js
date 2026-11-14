"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // HAMBURGER MENU
    // =========================

    const hamburger = document.querySelector(".hamburger");
    const navigation = document.querySelector(".main-navigation");

    if (hamburger && navigation) {

        hamburger.addEventListener("click", () => {

            navigation.classList.toggle("open");

            const isOpen = navigation.classList.contains("open");

            hamburger.setAttribute(
                "aria-expanded",
                isOpen
            );
        });
    }


    // =========================
    // GALLERY LIGHTBOX
    // =========================

const galleryItems = document.querySelectorAll(
    ".gallery-item, .accessory-card, .redingote-card, .home-hero, .tennis-item, .footwear-card, .boot-card, .collection-card"
);

    const lightbox = document.querySelector(".lightbox");

    const lightboxImage =
        document.querySelector(".lightbox-image");

    const lightboxClose =
        document.querySelector(".lightbox-close");


    galleryItems.forEach(item => {

        item.addEventListener("click", () => {

            if (!lightbox || !lightboxImage) {
                return;
            }

            const imageURL =
                item.getAttribute("data-image");

            const imageAlt =
                item.getAttribute("data-alt");

            lightboxImage.src = imageURL;

            lightboxImage.alt = imageAlt;

            lightbox.classList.add("open");

            lightbox.setAttribute(
                "aria-hidden",
                "false"
            );
        });
    });


    // Close lightbox button

    if (lightboxClose && lightbox) {

        lightboxClose.addEventListener("click", () => {

            lightbox.classList.remove("open");

            lightbox.setAttribute(
                "aria-hidden",
                "true"
            );
        });
    }


    // Close when background is clicked

    if (lightbox) {

        lightbox.addEventListener("click", evt => {

            if (evt.target === lightbox) {

                lightbox.classList.remove("open");

                lightbox.setAttribute(
                    "aria-hidden",
                    "true"
                );
            }
        });
    }


    // Close with Escape key

    document.addEventListener("keydown", evt => {

        if (
            evt.key === "Escape" &&
            lightbox &&
            lightbox.classList.contains("open")
        ) {

            lightbox.classList.remove("open");

            lightbox.setAttribute(
                "aria-hidden",
                "true"
            );
        }
    });

});