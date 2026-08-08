// =========================
// MOBILE MENU
// =========================

const menuButton =
    document.querySelector(".menu-button");

const navLinks =
    document.querySelector(".nav-links");


menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});

// =========================
// CERTIFICATE VIEWER
// =========================

function openCertificate(button) {

    const image =
        button
        .closest(".certificate-image")
        .querySelector("img");

    const modal =
        document.getElementById("certificateModal");

    const modalImage =
        document.getElementById("certificateModalImage");


    modalImage.src = image.src;

    modal.classList.add("show");

}


function closeCertificate() {

    document
        .getElementById("certificateModal")
        .classList.remove("show");

}


/* Close by clicking outside */

document
    .getElementById("certificateModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeCertificate();

        }

    });


/* Close with Escape */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeCertificate();

    }

});