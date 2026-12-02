
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuButton && mainNav) {

    menuButton.addEventListener("click", function () {

        const isOpen = mainNav.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.textContent = isOpen ? "×" : "☰";

    });

    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            mainNav.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.textContent = "☰";

        });

    });

}


// 2. FAQ ACCORDION

document.querySelectorAll(".faq-question").forEach(button => {

    button.addEventListener("click", function () {

        const item = button.closest(".faq-item");

        const isOpen = item.classList.toggle("open");

        button.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        const icon = button.querySelector("span");

        if (icon) {
            icon.textContent = isOpen ? "−" : "+";
        }

    });

});


// 3. GALLERY FILTERS

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".filter").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        document.querySelectorAll(".gallery-grid figure").forEach(card => {

            const category = card.dataset.category;

            const shouldHide =
                selectedCategory !== "all" &&
                category !== selectedCategory;

            card.classList.toggle("hidden", shouldHide);

        });

    });

});


// 4. CONTACT FORM PACKAGE SELECTION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const params = new URLSearchParams(window.location.search);

    const selectedPackage = params.get("package");
    const selectedEvent = params.get("event");

    const packageDropdown = document.getElementById("packageType");
    const eventDropdown = document.getElementById("eventType");

    if (selectedPackage && packageDropdown) {

        const packageOption = [...packageDropdown.options].find(
            option =>
                option.value.toLowerCase() === selectedPackage.toLowerCase()
        );

        if (packageOption) {
            packageDropdown.value = packageOption.value;
        }

    }

    if (selectedEvent && eventDropdown) {

        const eventOption = [...eventDropdown.options].find(
            option =>
                option.value.toLowerCase() === selectedEvent.toLowerCase()
        );

        if (eventOption) {
            eventDropdown.value = eventOption.value;
        }

    }

}


// 5. PREVENT PAST EVENT DATES

const eventDate = document.getElementById("eventDate");

if (eventDate) {

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    eventDate.min = localToday;

}


// 6. CONTACT FORM VALIDATION

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const formMessage = document.getElementById("formMessage");

        const name = document.getElementById("fullName").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const eventType = document.getElementById("eventType").value;

        const message = document.getElementById("message").value.trim();


        // NAME VALIDATION

        if (name.length < 2) {

            showFormMessage(
                "Please enter a valid name.",
                "error"
            );

            return;

        }


        // EMAIL VALIDATION

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showFormMessage(
                "Please enter a valid email address.",
                "error"
            );

            return;

        }


        // PHONE VALIDATION

        const digits = phone.replace(/\D/g, "");

        if (digits.length < 10 || digits.length > 15) {

            showFormMessage(
                "Please enter a valid phone number.",
                "error"
            );

            return;

        }


        // EVENT VALIDATION

        if (!eventType) {

            showFormMessage(
                "Please select your event type.",
                "error"
            );

            return;

        }


        // MESSAGE VALIDATION

        if (message.length < 10) {

            showFormMessage(
                "Please provide more details about your event.",
                "error"
            );

            return;

        }


        // SUCCESS MESSAGE

        showFormMessage(
            "Thank you, " + name +
            "! Your event enquiry has been completed successfully.",
            "success"
        );

        contactForm.reset();

    });

}


// 7. FORM MESSAGE FUNCTION

function showFormMessage(message, type) {

    const formMessage = document.getElementById("formMessage");

    if (!formMessage) return;

    formMessage.textContent = message;

    if (type === "success") {

        formMessage.style.color = "#28734B";

    } else {

        formMessage.style.color = "#B42318";

    }

}


// 8. QUICK EVENT PLANNER

const planner = document.getElementById("quickPlanner");

if (planner) {

    planner.addEventListener("submit", function (event) {

        event.preventDefault();

        const eventType = document.getElementById("plannerType").value;

        const guests = document.getElementById("plannerGuests").value;

        const packageName = document.getElementById("plannerPackage").value;

        const params = new URLSearchParams({

            event: eventType,

            guests: guests,

            package: packageName

        });

        window.location.href = "contact.html?" + params.toString();

    });

}


// 9. FOOTER YEAR

const yearElement = document.querySelector(".year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}