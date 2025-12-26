function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}
 const form = document.getElementById("contactForm");
  const inputs = form.querySelectorAll("input, textarea");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;

    inputs.forEach((input) => {
      const error = input.nextElementSibling;
      error.textContent = "";

      if (!input.checkValidity()) {
        isValid = false;

        if (input.validity.valueMissing) {
          error.textContent = "This field is required";
        } else if (input.validity.typeMismatch) {
          error.textContent = "Please enter a valid email address";
        } else if (input.validity.tooShort) {
          error.textContent = `Minimum ${input.minLength} characters required`;
        }
      }
    });

    if (isValid) {
      alert("Message sent successfully!");
      form.reset();
    }
  });