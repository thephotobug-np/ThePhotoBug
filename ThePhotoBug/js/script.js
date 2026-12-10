
// Interactive Portfolio Gallery

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeButton = document.getElementById("close-lightbox");

const galleryButtons = document.querySelectorAll(".gallery-button");

if (lightbox) {

    // Open the selected photograph
    galleryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const image = button.querySelector("img");

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
            lightboxCaption.textContent = image.alt;

            lightbox.showModal();

        });

    });

    // Close using the close button
    closeButton.addEventListener("click", function () {

        lightbox.close();

    });

    // Close by clicking outside the image viewer
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            const rect = lightbox.getBoundingClientRect();

            if (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
            ) {
                lightbox.close();
            }

        }

    });

}

// Contact Form Validation

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();

        // Check required fields
        if (fullName === "" || email === "" ||
            service === "" || message === "") {

            formFeedback.textContent =
                "Please complete all required fields.";

            formFeedback.className = "error-message";

            return;
        }

        // Validate phone number if entered
        const phonePattern = /^\+?[\d\s()-]{7,20}$/;

        if (phone !== "" &&
            (!phonePattern.test(phone) ||
             phone.replace(/\D/g, "").length < 7)) {

            formFeedback.textContent =
                "Please enter a valid phone number.";

            formFeedback.className = "error-message";

            return;
        }

        // Validate message length
        if (message.length < 10) {

            formFeedback.textContent =
                "Please enter a message of at least 10 characters.";

            formFeedback.className = "error-message";

            return;
        }

        // Successful demonstration
        formFeedback.textContent =
            "Thank you, " + fullName +
            "! Your form has been validated successfully. " +
            "This is a demonstration; no message has been sent.";

        formFeedback.className = "success-message";

        contactForm.reset();

    });

}
