
// Green Energy Website

// Mobile navigation
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Green Energy!");

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Current year
    const footer = document.querySelector("footer");

    if (footer) {
        console.log("Green Energy Website Ready!");
    }

});
