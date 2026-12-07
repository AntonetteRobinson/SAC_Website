// Load the SDG overview from sdgs.json.

// LOAD SDG CONTENT
function loadSdgsPage(data) {

    // Set the page text
    document.getElementById("sdgs-label").textContent = data.page.label;
    document.getElementById("sdgs-title").textContent = data.page.title;
    document.getElementById("sdgs-intro").textContent = data.page.intro;

    document.getElementById("sdgs-bottom-title").textContent = data.page.bottomTitle;
    document.getElementById("sdgs-bottom-text").textContent = data.page.bottomText;

    // Find the goal cards container
    const goalCards = document.getElementById("goal-cards");

    // Create a card for each goal
    data.goals.forEach(function (goal) {

        const card = document.createElement("article");
        card.classList.add("goal-card");

        const image = document.createElement("img");
        image.src = goal.image;
        image.alt = goal.title;

        const content = document.createElement("div");
        content.classList.add("goal-card-content");

        const goalNumber = document.createElement("span");
        goalNumber.textContent = `Goal ${goal.id}`;

        const heading = document.createElement("h3");
        heading.textContent = goal.title;

        const description = document.createElement("p");
        description.textContent = goal.description;

        const link = document.createElement("a");
        link.href = `goal${goal.id}.html`;
        link.textContent = "Explore Goal →";

        content.appendChild(goalNumber);
        content.appendChild(heading);
        content.appendChild(description);
        content.appendChild(link);

        card.appendChild(image);
        card.appendChild(content);
        goalCards.appendChild(card);

    });

}


// LOAD SDGS.JSON
document.addEventListener("DOMContentLoaded", function () {

    const localJsonFile = "sdgs.json";

    fetch(localJsonFile)

        .then(response => response.json())

        .then(data => {

            loadSdgsPage(data);

        })

        .catch(error => {
            console.error("Error loading SDG page:", error);
        });

});
