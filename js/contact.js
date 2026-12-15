
// Contact Form Elements

const contactForm = document.getElementById("contactForm");
const messageInput = document.getElementById("message");
const characterCount = document.getElementById("characterCount");
const formStatus = document.getElementById("formStatus");

const copyEmail = document.getElementById("copyEmail");
const copyStatus = document.getElementById("copyStatus");

const emailAddress = "validaabilova40@gmail.com";


// Character Counter

if (messageInput && characterCount) {

    messageInput.addEventListener("input", () => {

        const length = messageInput.value.length;

        characterCount.textContent = `${length} / 1000`;

    });

}


// Copy Email Address

if (copyEmail) {

    copyEmail.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(emailAddress);

            copyEmail.innerHTML = `
                <i class="fa-solid fa-check"></i>
                Email Copied!
            `;

            copyStatus.textContent =
                "Email address copied to clipboard.";

            setTimeout(() => {

                copyEmail.innerHTML = `
                    <i class="fa-regular fa-copy"></i>
                    Copy Email Address
                `;

                copyStatus.textContent = "";

            }, 2500);

        } catch (error) {

            copyStatus.textContent =
                "Please copy the email address manually.";

        }

    });

}


// Contact Form Submission

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const fullName =
            document.getElementById("fullName").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value;

        const message =
            messageInput.value.trim();

        if (!fullName || !email || !subject || !message) {

            formStatus.textContent =
                "Please complete all fields.";

            return;
        }

        const emailSubject =
            encodeURIComponent(`${subject} - Portfolio Contact`);

        const emailBody = encodeURIComponent(
            `Hello Valida,\n\n${message}\n\n` +
            `Best regards,\n${fullName}\n${email}`
        );

        const mailtoLink =
            `mailto:${emailAddress}?subject=${emailSubject}&body=${emailBody}`;

        formStatus.textContent =
            "If your email app opens, review the draft and send your message.";

        window.location.href = mailtoLink;

    });

}
