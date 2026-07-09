document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signup-form");
    const successMsg = document.getElementById("successMsg");

    const fields = {
        name: {
            input: document.querySelector("#name"),
            error: document.querySelector("#name-error"),
            validate: (value) => value.trim().length >= 3
                ? ""
                : "Username must be at least 3 characters"
        },
        email: {
            input: document.querySelector("#email"),
            error: document.querySelector("#email-error"),
            validate: (value) => {
                const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return pattern.test(value.trim())
                    ? ""
                    : "Please enter a valid email address";
            }
        },
        password: {
            input: document.querySelector("#password"),
            error: document.querySelector("#password-error"),
            validate: (value) => {
                const trimmed = value.trim();
                if (trimmed.length < 8) {
                    return "Password must be at least 8 characters";
                }
                if (!/[A-Z]/.test(trimmed)) {
                    return "Password must contain at least one uppercase letter";
                }
                if (!/[a-z]/.test(trimmed)) {
                    return "Password must contain at least one lowercase letter";
                }
                if (!/[0-9]/.test(trimmed)) {
                    return "Password must contain at least one number";
                }
                if (!/[!@#$%^&*(),.?":{}|<>]/.test(trimmed)) {
                    return "Password must contain at least one special character";
                }
                return "";
            }
        },
        confirmPassword: {
            input: document.querySelector("#confirm-password"),
            error: document.querySelector("#confirm-password-error"),
            validate: (value) => value.trim() === fields.password.input.value.trim()
                ? ""
                : "Passwords do not match"
        }
    };

    function validateField(key) {
        const field = fields[key];
        const message = field.validate(field.input.value);
        field.error.textContent = message;
        field.input.classList.remove("valid", "invalid");
        field.input.classList.add(message ? "invalid" : "valid");
        return message === "";
    }

    Object.keys(fields).forEach((key) => {
        const field = fields[key];
        field.input.addEventListener("input", () => validateField(key));
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const result = Object.keys(fields).map((key) => validateField(key));
        const allValid = result.every((valid) => valid);

        if (allValid) {
            successMsg.style.display = "block";
            form.reset();
            Object.values(fields).forEach((field) => field.input.classList.remove("valid", "invalid"));
            setTimeout(() => {
                successMsg.style.display = "none";
            }, 5000);
        } else {
            successMsg.style.display = "none";
        }
    });
});
