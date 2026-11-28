document.addEventListener('DOMContentLoaded', () => {
    const cards = document.getElementsByClassName("exp-header-row");
    for (let i = 0; i < cards.length; ++i) {
        cards[i].addEventListener("click", function () {
            this.parentElement.classList.toggle("is-open");
        });
    }
});