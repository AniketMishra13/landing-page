

const contactForm = document.getElementById("contactForm");

const firstNameInput =
    document.getElementById("firstName");

const lastNameInput =
    document.getElementById("lastName");

const emailAddressInput =
    document.getElementById("emailAddress");

const phoneNumberInput =
    document.getElementById("phoneNumber");

const companyNameInput =
    document.getElementById("companyName");

const messageInput =
    document.getElementById("message");

const successMessage =
    document.getElementById("successMessage");

/* =====================================================
   VALIDATION PATTERNS
===================================================== */

const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const phonePattern =
    /^[0-9]{10}$/;

/* =====================================================
   ERROR HANDLING
===================================================== */

function setFieldError(
    inputElement,
    errorElementId,
    errorMessage
) {
    inputElement.setAttribute(
        "aria-invalid",
        "true"
    );

    document.getElementById(
        errorElementId
    ).textContent = errorMessage;
}

function clearFieldError(
    inputElement,
    errorElementId
) {
    inputElement.removeAttribute(
        "aria-invalid"
    );

    document.getElementById(
        errorElementId
    ).textContent = "";
}

function clearAllErrors() {

    clearFieldError(
        firstNameInput,
        "firstNameError"
    );

    clearFieldError(
        lastNameInput,
        "lastNameError"
    );

    clearFieldError(
        emailAddressInput,
        "emailError"
    );

    clearFieldError(
        phoneNumberInput,
        "phoneError"
    );

    clearFieldError(
        companyNameInput,
        "companyError"
    );

    clearFieldError(
        messageInput,
        "messageError"
    );

    successMessage.textContent = "";
}

/* =====================================================
   FORM VALIDATION
===================================================== */

contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        clearAllErrors();

        let isFormValid = true;

        if (
            !firstNameInput.value.trim()
        ) {
            setFieldError(
                firstNameInput,
                "firstNameError",
                "First name is required."
            );

            isFormValid = false;
        }

        if (
            !lastNameInput.value.trim()
        ) {
            setFieldError(
                lastNameInput,
                "lastNameError",
                "Last name is required."
            );

            isFormValid = false;
        }

        if (
            !emailPattern.test(
                emailAddressInput.value.trim()
            )
        ) {
            setFieldError(
                emailAddressInput,
                "emailError",
                "Enter a valid email address."
            );

            isFormValid = false;
        }

        if (
            !phonePattern.test(
                phoneNumberInput.value.trim()
            )
        ) {
            setFieldError(
                phoneNumberInput,
                "phoneError",
                "Enter a valid 10-digit phone number."
            );

            isFormValid = false;
        }

        if (
            !companyNameInput.value.trim()
        ) {
            setFieldError(
                companyNameInput,
                "companyError",
                "Company name is required."
            );

            isFormValid = false;
        }

        if (
            !messageInput.value.trim()
        ) {
            setFieldError(
                messageInput,
                "messageError",
                "Message is required."
            );

            isFormValid = false;
        }

        if (!isFormValid) {

            const firstInvalidField =
                document.querySelector(
                    '[aria-invalid="true"]'
                );

            if (firstInvalidField) {
                firstInvalidField.focus();
            }

            return;
        }

        successMessage.textContent =
            "Form submitted successfully.";

        contactForm.reset();

        updateCharacterCounter();
    }
);

/* =====================================================
   LIVE VALIDATION
===================================================== */

firstNameInput.addEventListener(
    "input",
    () => clearFieldError(
        firstNameInput,
        "firstNameError"
    )
);

lastNameInput.addEventListener(
    "input",
    () => clearFieldError(
        lastNameInput,
        "lastNameError"
    )
);

emailAddressInput.addEventListener(
    "input",
    () => clearFieldError(
        emailAddressInput,
        "emailError"
    )
);

phoneNumberInput.addEventListener(
    "input",
    () => clearFieldError(
        phoneNumberInput,
        "phoneError"
    )
);

companyNameInput.addEventListener(
    "input",
    () => clearFieldError(
        companyNameInput,
        "companyError"
    )
);

messageInput.addEventListener(
    "input",
    () => clearFieldError(
        messageInput,
        "messageError"
    )
);

/* =====================================================
   CHARACTER COUNTER
===================================================== */

const messageCounter =
    document.getElementById(
        "messageCounter"
    );

function updateCharacterCounter() {

    const currentLength =
        messageInput.value.length;

    messageCounter.textContent =
        `${currentLength} / 500 characters`;
}

messageInput.addEventListener(
    "input",
    updateCharacterCounter
);

updateCharacterCounter();

/* =====================================================
   DARK MODE
===================================================== */

const themeToggleButton =
    document.getElementById(
        "themeToggleButton"
    );

const savedTheme =
    localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add(
        "dark-theme"
    );
}

themeToggleButton.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark-theme"
        );

        const selectedTheme =
            document.body.classList.contains(
                "dark-theme"
            )
                ? "dark"
                : "light";

        localStorage.setItem(
            "theme",
            selectedTheme
        );
    }
);

/* =====================================================
   MODAL
===================================================== */

const modal =
    document.getElementById("modal");

const openModalButton =
    document.getElementById(
        "openModalButton"
    );

const closeModalButton =
    document.getElementById(
        "closeModalButton"
    );

const focusableSelectors =
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

function trapFocus(event) {

    if (event.key !== "Tab") {
        return;
    }

    const focusableElements =
        modal.querySelectorAll(
            focusableSelectors
        );

    const firstElement =
        focusableElements[0];

    const lastElement =
        focusableElements[
            focusableElements.length - 1
        ];

    if (
        event.shiftKey &&
        document.activeElement ===
            firstElement
    ) {
        event.preventDefault();
        lastElement.focus();
    }

    if (
        !event.shiftKey &&
        document.activeElement ===
            lastElement
    ) {
        event.preventDefault();
        firstElement.focus();
    }
}

function openModal() {

    modal.hidden = false;

    closeModalButton.focus();

    document.addEventListener(
        "keydown",
        trapFocus
    );
}

function closeModal() {

    modal.hidden = true;

    openModalButton.focus();

    document.removeEventListener(
        "keydown",
        trapFocus
    );
}

openModalButton.addEventListener(
    "click",
    openModal
);

closeModalButton.addEventListener(
    "click",
    closeModal
);

/* =====================================================
   ESC KEY CLOSE
===================================================== */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            !modal.hidden
        ) {
            closeModal();
        }
    }
);

/* =====================================================
   CLICK OUTSIDE CLOSE
===================================================== */

modal.addEventListener(
    "click",
    (event) => {

        if (
            event.target === modal
        ) {
            closeModal();
        }
    }
);