// team page js 

// Fetch the JSON, then add one card per member
//function to create one card


function createMemberCard(member) {

    const teamCard = document.createElement("article");
    teamCard.setAttribute('class', 'member');

    const inner = document.createElement("div");
    inner.setAttribute('class', 'member_inner');

    // Front of team card
    const front = document.createElement("section");
    front.setAttribute('class', 'member_front');

    const memberImage = document.createElement("img");
    memberImage.setAttribute('class', 'member_photo');
    memberImage.src = member.photo;
    memberImage.alt = member.alt || member.name + " profile picture";

    const heading = document.createElement("h3");
    heading.textContent = member.name;

    const bio = document.createElement("p");
    bio.textContent = member.bio;

    front.append(memberImage, heading, bio);

    // Back of team card
    const back = document.createElement("section");
    back.setAttribute('class', 'member_back');


    const roleHeading = document.createElement("h3");
    roleHeading.textContent = "Role";

    const role = document.createElement("p");
    role.textContent = member.role;

    const contributionsHeading = document.createElement("h3");
    contributionsHeading.textContent = "Contributions and Responsibilities";
    
    const list = document.createElement("ul");

    member.contributions.forEach(item => {

        const li = document.createElement("li");
        li.textContent = item;

        list.appendChild(li);

    });

    back.append(roleHeading, role, contributionsHeading, list);
        

    inner.append(front, back);
    teamCard.appendChild(inner);

    // Flip card
    if (window.matchMedia("(hover: none)").matches) {

        teamCard.addEventListener("click", () => {
            teamCard.classList.toggle("flipped");
        });

    }

    return teamCard;
}


// Load JSON data
document.addEventListener('DOMContentLoaded', () => {


    const teamElement = document.getElementById('team_card_wrapper');
    const localJsonFile = "teamData.json";


    if (!teamElement) {
        console.error("Team element not found");
        return;
    }

    fetch(localJsonFile)

        .then(response => {

            if (!response.ok) {
                throw new Error("Could not load JSON file");
            }

            return response.json();

        })

        .then(responseData => {

            console.log(responseData);

            document.getElementById("page_heading").textContent = responseData.heading;
            document.getElementById("page_description").textContent = responseData.description;

            responseData.members.forEach(member => {

                const memberCard = createMemberCard(member);

                teamElement.appendChild(memberCard);

            });

        })

        .catch(error => {

            console.error("Error fetching or parsing JSON:", error);

        });

});