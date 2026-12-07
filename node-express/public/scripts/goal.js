// Load one goal from goals.json.

// GOAL PAGE FUNCTION
function loadGoal(data) {

    // Find the goal page
    const goalPage = document.querySelector(".goal-page");

    if (!goalPage) {
        console.error("Goal page element not found");
        return;
    }

    // Find this page's goal
    const goalId = Number(goalPage.dataset.goalId);
    const goal = data.goals.find(function (item) {
        return item.id === goalId;
    });

    // Check that the goal exists
    if (!goal) {
        throw new Error(`Goal ${goalId} was not found in goals.json`);
    }

    // Set the page text
    document.title = `Goal ${goal.id} - ${goal.title}`;
    document.getElementById("goal-label").textContent = `Sustainable Development Goal ${goal.id}`;
    document.getElementById("goal-title").textContent = goal.title;
    document.getElementById("goal-intro").textContent = goal.intro;

    // Set the goal image
    const image = document.getElementById("goal-image");
    image.src = goal.heroImage;
    image.alt = goal.title;

    // Set the overview
    document.getElementById("goal-challenge-heading").textContent = goal.challengeHeading;
    document.getElementById("goal-overview").textContent = goal.overview;
    document.getElementById("goal-context").textContent = goal.goalContext;

    // Add key areas
    const keyAreas = document.getElementById("goal-key-areas");

    goal.keyAreas.forEach(function (area) {

        const paragraph = document.createElement("p");
        paragraph.textContent = area;
        keyAreas.appendChild(paragraph);

    });

    // Add impact cards
    const impactCards = document.getElementById("goal-impact");

    goal.impact.forEach(function (item) {

        const card = document.createElement("article");
        const heading = document.createElement("h3");
        const paragraph = document.createElement("p");

        heading.textContent = item.heading;
        paragraph.textContent = item.text;

        card.appendChild(heading);
        card.appendChild(paragraph);
        impactCards.appendChild(card);

    });

    // Add actions
    document.getElementById("goal-action-intro").textContent = goal.actionIntro;

    const actions = document.getElementById("goal-actions");

    goal.actions.forEach(function (action, index) {

        const paragraph = document.createElement("p");
        const number = document.createElement("strong");

        number.textContent = String(index + 1).padStart(2, "0");

        paragraph.appendChild(number);
        paragraph.appendChild(document.createTextNode(` ${action}`));
        actions.appendChild(paragraph);

    });

    // Add links to other goals
    const otherGoals = document.getElementById("other-goals-links");

    data.goals.forEach(function (item) {

        if (item.id !== goal.id) {

            const link = document.createElement("a");
            const title = document.createElement("strong");

            link.href = `goal${item.id}.html`;
            link.appendChild(document.createTextNode(`Goal ${item.id}`));
            link.appendChild(document.createElement("br"));

            title.textContent = `${item.title} →`;
            link.appendChild(title);
            otherGoals.appendChild(link);

        }

    });

}


// LOAD GOALS.JSON
document.addEventListener("DOMContentLoaded", function () {

    const localJsonFile = "goals.json";

    fetch(localJsonFile)

        .then(response => response.json())

        .then(data => {

            loadGoal(data);

        })

        .catch(error => {
            console.error("Error loading goals:", error);
        });

});
