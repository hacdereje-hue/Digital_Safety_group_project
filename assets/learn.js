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