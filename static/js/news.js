document.querySelectorAll(".news-card").forEach(card=>{
    card.addEventListener("click", e=>{
        if(e.target.classList.contains("more-news-btn")) return;
        card.classList.toggle("active");
    });
});