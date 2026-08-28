const cards = [
    {
        number: "01",
        name: "Lovers Lake",
        image: "images/lovers-lake.jpeg",
        description:
            "This place is known as the lovers lake but honestly with a view like this not sure how often lovebirds will come here. A campus spot where romance meets questionable quality water."
    },
    {
        number: "02",
        name: "Running Track",
        image: "images/running-track.jpeg",
        description:
            "Technically a recreation spot. Emotionally? Absolutely not. Five laps of this track during summer PE classes were enough to make me never want to see it again.😭"
    },
    {
        number: "03",
        name: "Admin Block",
        image: "images/admin-block.jpeg",
        description:
            "Honestly, my favourite spot on the whole campus. there's just something about this place that just screams NSUT."
    },
    {
        number: "04",
        name: "APJ Washroom",
        image: "images/apj-washroom.jpeg",
        description:
        "The only genuinely good washroom on the whole campus. I posted this on my Insta story and people literally asked which mall I was in 😂✌️"
    }
];

const container = document.getElementById("cards-container");

cards.forEach(card => {
    const cardWrapper = document.createElement("div");
    cardWrapper.className = "card-wrapper";

    cardWrapper.innerHTML = `
        <div class="trading-card">

            <div class="card-face card-front">
                <div class="card-image">
                    <img src="${card.image}" alt="${card.name}">
                    <div class="image-shade"></div>

                    <span class="card-number">${card.number}</span>

                    <span class="nsut-badge">
                        NSUT
                    </span>

                    <div class="front-title">
                        <span>CAMPUS COLLECTION</span>
                        <h2>${card.name}</h2>
                    </div>
                </div>

                <div class="card-footer">
                    <span>NSUT • DELHI</span>
                    <span>✦ TRADING CARD</span>
                </div>
            </div>

            <div class="card-face card-back">
                <div class="back-content">

                    <div class="back-top">
                        <span>NSUT</span>
                        <span>${card.number} / 04</span>
                    </div>

                    <div class="back-icon">✦</div>

                    <p class="back-label">THE CAMPUS CHRONICLES</p>

                    <h2>${card.name}</h2>

                    <div class="gold-line"></div>

                    <p class="description">
                        ${card.description}
                    </p>

                    <div class="flip-hint">
                        <span>↻</span> HOVER TO FLIP BACK
                    </div>

                </div>
            </div>

        </div>
    `;

    container.appendChild(cardWrapper);

    // Also allow clicking on mobile
    cardWrapper.addEventListener("click", () => {
        cardWrapper.classList.toggle("flipped");
    });
});