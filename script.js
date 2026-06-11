document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Ação do Botão de Informações Extras
    const btnInfo = document.getElementById("btnInfo");
    const infoExtra = document.getElementById("infoExtra");

    btnInfo.addEventListener("click", function() {
        if (infoExtra.classList.contains("hide")) {
            infoExtra.classList.remove("hide");
            infoExtra.classList.add("show");
            btnInfo.textContent = "Ocultar Benefícios";
        } else {
            infoExtra.classList.remove("show");
            infoExtra.classList.add("hide");
            btnInfo.textContent = "Ver Benefícios Econômicos";
        }
    });

    // 2. Animação de Surgimento ao rolar a página (Scroll Animation)
    const cards = document.querySelectorAll(".animate");

    function checkScroll() {
        const triggerBottom = window.innerHeight * 0.85;

        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;

            if (cardTop < triggerBottom) {
                card.classList.add("visible");
            }
        });
    }

    // Executa uma vez ao carregar e depois no scroll
    window.addEventListener("scroll", checkScroll);
    checkScroll(); 
});