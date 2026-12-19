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

// Automatic lesson completion tracking

const completedLessons = JSON.parse(
    localStorage.getItem("completedLessons") || "[]"
);

const lessonProgress = JSON.parse(
    localStorage.getItem("lessonProgress") || "{}"
);

const completeButtons = document.querySelectorAll(".complete-btn");

// Update individual lesson cards
completeButtons.forEach(function (button) {

    const lessonId = button.dataset.lesson;

    const card = button.closest(".lesson-card");

    const isCompleted = completedLessons.includes(lessonId);

    // Hide the old manual completion button
    button.hidden = true;

    // Update lesson progress
   const percentage = isCompleted
    ? 100
    : (lessonProgress[lessonId] || 0);

    card.querySelector(".progress-percentage").textContent =
        percentage + "%";

    card.querySelector(".progress-fill").style.width =
        percentage + "%";

    // Show completion status
    if (isCompleted) {
        card.classList.add("lesson-completed");
    }

});

// Update overall learning progress
function updateOverallProgress() {

    const totalLessons = completeButtons.length;

    const completedCount = Array.from(completeButtons).filter(
        function (button) {
            return completedLessons.includes(button.dataset.lesson);
        }
    ).length;

    const percentage = totalLessons > 0
        ? Math.round((completedCount / totalLessons) * 100)
        : 0;

    document.getElementById("overallProgressText").textContent =
        `${completedCount} of ${totalLessons} lessons completed`;

    document.getElementById("overallProgressFill").style.width =
        percentage + "%";

    document.getElementById("overallProgressPercentage").textContent =
        percentage + "% completed";
}

updateOverallProgress();