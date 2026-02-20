document.addEventListener("DOMContentLoaded", function () {
    const learnBtn = document.getElementById("learnMoreBtn");
    const learnBox = document.getElementById("learnMoreBox");

    if (learnBtn && learnBox) {
        learnBtn.addEventListener("click", function (e) {
            e.preventDefault();
            learnBox.classList.toggle("show");
        });
    }
});