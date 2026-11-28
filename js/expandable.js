// Smooth expandable scripting, similar to accordian
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.getElementsByClassName("expandable-header");
    for (let i = 0; i < cards.length; ++i) {
        cards[i].addEventListener("click", function () {
            this.parentElement.classList.toggle("is-open");
        });
    }
});