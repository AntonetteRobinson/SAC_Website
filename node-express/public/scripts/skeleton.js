
/*
This script loads the header, navigation bar and footer
from a local JSON file.
*/

// HEADER FUNCTION
function loadHeader(data) {

    const header = document.getElementById("main-header");

    if (!header) {
        console.error("Header element not found");
        return;
    }

    // heading
    const heading = document.createElement("h1");
    heading.textContent = data.header.heading;

    // subtitle
    const subtitle = document.createElement("p");
    subtitle.textContent = data.header.subtitle;

    // navigation
    const nav = document.createElement("nav");
    const ul = document.createElement("ul");

 
    const currentPage = window.location.pathname.split("/").pop();

    // Loop through navigation items
    data.navigation.forEach(function (item) {

        const li = document.createElement("li");

        const link = document.createElement("a");

        link.textContent = item.name;
        link.href = item.link;

        // Identify current page
        if (currentPage === item.link) {
            li.classList.add("active");
        }

        // Check if navigation item has a dropdown
        if (item.dropdown) {

            li.classList.add("dropdown");

            // Create dropdown details
            const details = document.createElement("details");
            details.classList.add("dropdown-details");

            // Create dropdown arrow
            const summary = document.createElement("summary");
            summary.classList.add("dropdown-arrow");

            // Create dropdown menu
            const dropdownMenu = document.createElement("ul");
            dropdownMenu.classList.add("dropdown-menu");

            // Loop through dropdown items
            item.dropdown.forEach(function (subItem) {

                const subLi = document.createElement("li");
                const subLink = document.createElement("a");

                subLink.textContent = subItem.name;
                subLink.href = subItem.link;

                // Identify current dropdown page
                if (currentPage === subItem.link) {
                    subLi.classList.add("active");
                    li.classList.add("active");
                }

                subLi.appendChild(subLink);
                dropdownMenu.appendChild(subLi);

            });

            details.appendChild(summary);
            details.appendChild(dropdownMenu);

            li.appendChild(link);
            li.appendChild(details);

        } else {

            li.appendChild(link);

        }

        ul.appendChild(li);

    });

    const darkModeButton = document.createElement("button");

    darkModeButton.id = "dark-mode-toggle";
    darkModeButton.setAttribute("aria-pressed", "false");

    darkModeButton.addEventListener("click", DarkMode);

    // Add navigation elements
    nav.appendChild(ul);
    nav.appendChild(darkModeButton)

    // Add everything to header
    header.appendChild(heading);
    header.appendChild(subtitle);
    header.appendChild(nav);

}

// FOOTER FUNCTION
function loadFooter(data) {

    const footer = document.querySelector("footer");

    if (!footer) {
        console.error("Footer element not found");
        return;
    }

    // Create email
    const footerEmail = document.createElement("p");
    footerEmail.textContent = data.footer.email;

    // Create contact
    const footerContact = document.createElement("p");
    footerContact.textContent = data.footer.contact;

    // Create copyright
    const footerCopyright = document.createElement("p");
    footerCopyright.textContent = data.footer.copyright;

    // Append footer elements
    footer.appendChild(footerEmail);
    footer.appendChild(footerContact);
    footer.appendChild(footerCopyright);

}


// MOBILE NAVIGATION FUNCTION

function loadmobileNav(data) {

    // Select the mobile navigation element
    const mobileNav = document.querySelector(".mobile_nav");

    if (!mobileNav) {
        console.error("Mobile navigation element not found");
        return;
    }

    // Create unordered list
    const ul = document.createElement("ul");

    // Loop through JSON navigation items
    data.navigation.forEach(function (item) {

        const li = document.createElement("li");
        const link = document.createElement("a");

        link.textContent = item.name;
        link.href = item.link;

        // Identify current page
        const currentPage = window.location.pathname.split("/").pop();

        if (currentPage === item.link) {
            li.classList.add("active");
        }

        li.appendChild(link);
        ul.appendChild(li);

    });

    // Add navigation links to mobile navigation
    mobileNav.appendChild(ul);
}



// LOAD JSON AND INITIALISE NAVIGATION
document.addEventListener("DOMContentLoaded", function () {

    const localJsonFile = "skeleton.json";

    // Hamburger menu for mobile navigation
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile_nav');

    if (hamburger && mobileNav) {

        hamburger.addEventListener('click', function () {

            mobileNav.classList.toggle('is-active');

            const isActive = mobileNav.classList.contains('is-active');

            hamburger.setAttribute('aria-expanded', isActive);

        });

    }


    
    fetch(localJsonFile)

        .then(response => response.json())

        .then(data => {

            loadHeader(data);
            loadFooter(data);
            loadmobileNav(data);

        })

        .catch(error => {
            console.error("Error loading skeleton:", error);
        });

});


