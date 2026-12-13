
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const submitButton = contactForm.querySelector('button[type="submit"]');

    if (name.length < 2 || subject.length < 3 || message.length < 10) {
        showMessage("Please check your form details.", "red");
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    try {
        const response = await fetch("http://localhost:8080/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fullName: name,
                email: email,
                subject: subject,
                message: message
            })
        });

        if (!response.ok) {
            const errorData = await response.json();

            const errorText = errorData.detail ||
                errorData.message ||
                "Please check your form details.";

            throw new Error(errorText);
        }

        showMessage("Your message has been submitted successfully!", "green");
        contactForm.reset();

    } catch (error) {
        showMessage(error.message || "Unable to submit. Please try again.", "red");
        console.error(error);

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    }
});

function showMessage(message, color) {
    formMessage.textContent = message;
    formMessage.style.color = color;
}

contactForm.addEventListener("input", function () {
    formMessage.textContent = "";
});
