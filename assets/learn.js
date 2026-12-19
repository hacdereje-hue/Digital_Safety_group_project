const searchInput = document.getElementById("lessonSearch");
const lessonCards = document.querySelectorAll(".lesson-card");
const filterButtons = document.querySelectorAll(".filter-btn");

let activeFilter = "all";

function filterLessons() {

    const searchText = searchInput.value.toLowerCase().trim();

    lessonCards.forEach(function (card) {

        const title = card.querySelector("h2").textContent.toLowerCase();

const description = card.querySelector("p").textContent.toLowerCase();

const level = card.dataset.level;

const matchesSearch = title.includes(searchText) ||
                      description.includes(searchText);

                      const matchesLevel = activeFilter === "all" || level === activeFilter;
                      card.style.display = matchesSearch && matchesLevel ? "" : "none";

});

}

searchInput.addEventListener("input", filterLessons);

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        activeFilter = button.dataset.filter;

        filterButtons.forEach(function (btn) {
    btn.classList.remove("active");
});

button.classList.add("active");

filterLessons();


});

});

// Lesson completion tracking

const completedLessons = JSON.parse(
    localStorage.getItem("completedLessons") || "[]"
);

const completeButtons = document.querySelectorAll(".complete-btn");

// Update overall learning progress
function updateOverallProgress() {

    const totalLessons = completeButtons.length;

    const completedCount = completedLessons.filter(function (lessonId) {
        return Array.from(completeButtons).some(function (button) {
            return button.dataset.lesson === lessonId;
        });
    }).length;

    const percentage = Math.round(
        (completedCount / totalLessons) * 100
    );

    document.getElementById("overallProgressText").textContent =
        `${completedCount} of ${totalLessons} lessons completed`;

    document.getElementById("overallProgressFill").style.width =
        percentage + "%";

    document.getElementById("overallProgressPercentage").textContent =
        percentage + "% completed";
}

completeButtons.forEach(function (button) {

    const lessonId = button.dataset.lesson;

    if (completedLessons.includes(lessonId)) {
        button.textContent = "Completed ✓";
        button.classList.add("completed");

        updateLessonProgress(button);
    }

    button.addEventListener("click", function () {

        if (!completedLessons.includes(lessonId)) {

            completedLessons.push(lessonId);

            localStorage.setItem(
                "completedLessons",
                JSON.stringify(completedLessons)
            );

            button.textContent = "Completed ✓";
            button.classList.add("completed");

            updateLessonProgress(button);
        }

    });

});

updateOverallProgress();

function updateLessonProgress(button) {

    const card = button.closest(".lesson-card");

    card.querySelector(".progress-percentage").textContent = "100%";

    card.querySelector(".progress-fill").style.width = "100%";
}