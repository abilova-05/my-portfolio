
// Project Filtering

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectCount = document.getElementById("projectCount");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Update active filter

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        const selectedCategory = button.dataset.filter;

        let visibleCount = 0;

        // Filter projects

        projectCards.forEach(card => {

            const projectCategory = card.dataset.category;

            const matches =
                selectedCategory === "all" ||
                selectedCategory === projectCategory;

            card.classList.remove("filter-animation");

            if (matches) {

                card.hidden = false;
                card.classList.add("visible");

                // Restart animation
                void card.offsetWidth;

                card.classList.add("filter-animation");

                visibleCount++;

            } else {

                card.hidden = true;

            }

        });

        // Update project count

        if (projectCount) {

            projectCount.textContent =
                `Showing ${visibleCount} ${
                    visibleCount === 1 ? "project" : "projects"
                }`;

        }

    });

});


// Project Image Loading

const projectImages = document.querySelectorAll(
    ".project-image img"
);

projectImages.forEach(img => {

    function showImage() {
        img.classList.add("loaded");
    }

    function hideImage() {
        img.style.display = "none";
    }

    img.addEventListener("load", showImage);
    img.addEventListener("error", hideImage);

    if (img.complete) {

        if (img.naturalWidth > 0) {
            showImage();
        } else {
            hideImage();
        }

    }

});
