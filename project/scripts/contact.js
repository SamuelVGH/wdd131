

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");



function handleFormSubmit(event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const formData = new FormData(contactForm);

    const contactMessage = {
        name: formData.get("name").trim(),
        email: formData.get("email").trim(),
        subject: formData.get("subject"),
        message: formData.get("message").trim(),
        date: new Date().toLocaleDateString()
    };

    if (
        contactMessage.name.length < 2 ||
        contactMessage.message.length < 10
    ) {
        formFeedback.textContent = "Please enter a valid name and message.";
        return;
    }



    let savedMessages = JSON.parse(
        localStorage.getItem("lensMessages")
    ) || [];

    // NEW MESSAGE

    savedMessages.push(contactMessage);

    // ONLY FIVE MESSAGES

    savedMessages = savedMessages.slice(-5);

    

    localStorage.setItem(
        "lensMessages",
        JSON.stringify(savedMessages)
    );

    

    formFeedback.textContent = `Thank you, ${contactMessage.name}! Your message has been saved successfully in this browser.`;

    contactForm.reset();
}



if (contactForm) {
    contactForm.addEventListener("submit", handleFormSubmit);
}