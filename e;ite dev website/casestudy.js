 
// FILTER SYSTEM
const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        // active button
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        cards.forEach(card => {

            if(filter === "all"){
                card.classList.remove("hide");
            }
            else{
                if(card.classList.contains(filter)){
                    card.classList.remove("hide");
                }else{
                    card.classList.add("hide");
                }
            }
        });
    });
});


// SCROLL ANIMATION (fade-in cards)
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

cards.forEach(card => {
    observer.observe(card);
});
