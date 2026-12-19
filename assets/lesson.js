const lessonId = document.body.dataset.lessonId;
const lessonPages = LESSON_DATA[lessonId];

// Get the lesson viewer elements
const lessonPage = document.getElementById("lessonPage");
const pageIndicator = document.getElementById("pageIndicator");
const pagePercentage = document.getElementById("pagePercentage");
const lessonProgressFill = document.getElementById("lessonProgressFill");

const previousButton = document.getElementById("previousPage");
const nextButton = document.getElementById("nextPage");

// Track the current lesson page
let currentPage = 0;

// Save the current lesson page
function saveLessonPage() {

    savedPages[lessonId] = currentPage;

    const percentage = Math.round(
    (currentPage / lessonPages.length) * 100
);

const lessonProgress = JSON.parse(
    localStorage.getItem("lessonProgress") || "{}"
);

lessonProgress[lessonId] = percentage;

localStorage.setItem(
    "lessonProgress",
    JSON.stringify(lessonProgress)
);

    localStorage.setItem(
        "lessonCurrentPages",
        JSON.stringify(savedPages)
    );

}

// Load the saved lesson page
const savedPages = JSON.parse(
    localStorage.getItem("lessonCurrentPages") || "{}"
);

currentPage = savedPages[lessonId] || 0;

// Display the current lesson page
function renderLessonPage() {

    const page = lessonPages[currentPage];

    // Display page content
    lessonPage.innerHTML = `
        <span class="page-category">${page.category}</span>
        <h2>${page.title}</h2>
        ${page.content}
    `;

    // Calculate progress
    const totalPages = lessonPages.length;
   const percentage = Math.round((currentPage / totalPages) * 100);

    // Update progress information
    pageIndicator.textContent = `Page ${currentPage + 1} of ${totalPages}`;
    pagePercentage.textContent = percentage + "%";
    lessonProgressFill.style.width = percentage + "%";

    // Disable Previous button on first page
    previousButton.disabled = currentPage === 0;

    // Change Next button text on final page
    if (currentPage === totalPages - 1) {
        nextButton.textContent = "Complete Lesson ✓";
    } else {
        nextButton.textContent = "Next →";
    }
}

// Previous page functionality
previousButton.addEventListener("click", function () {

    if (currentPage > 0) {
        currentPage--;

        saveLessonPage();  // Save the new page number

        renderLessonPage();
    }

});

// Next page functionality
nextButton.addEventListener("click", function () {

    if (currentPage < lessonPages.length - 1) {
        currentPage++;

        saveLessonPage();  // Save the new page number

        renderLessonPage();

    } else {

        // Set lesson progress to 100%
const lessonProgress = JSON.parse(
    localStorage.getItem("lessonProgress") || "{}"
);

lessonProgress[lessonId] = 100;

localStorage.setItem(
    "lessonProgress",
    JSON.stringify(lessonProgress)
);

    // Mark the lesson as completed
    const completedLessons = JSON.parse(
        localStorage.getItem("completedLessons") || "[]"
    );

    if (!completedLessons.includes(lessonId)) {
        completedLessons.push(lessonId);

        localStorage.setItem(
            "completedLessons",
            JSON.stringify(completedLessons)
        );
    }

    alert("Congratulations! You have completed the Password Security lesson.");
}

});

// Display the first lesson page when the page loads
renderLessonPage();