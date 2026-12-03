let myForm = document.querySelector("#myForm");
console.log("Form:", myForm);
let myName= document.querySelector("#fname");
let myLastName= document.querySelector("#lname");
let myEmail= document.querySelector("#Email");
let confirmMessage= document.querySelector(".confirmMessage");
let myMessage = document.querySelector("#messageInput");

if (myForm){
    myForm.addEventListener("submit", function(event){
    event.preventDefault();
    const formData = {
        fName: myName.value,
        lName: myLastName.value,
        Email: myEmail.value,
        messageInput: myMessage.value
    };

    fetch("/submit-newsletter", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(formData)
});

        confirmMessage.textContent = 
        `Thank you, ${myName.value} ${myLastName.value}. Your message has been recieved,
        we will contact you at ${myEmail.value}.`;

        myForm.reset();
    });
}


const hamburger = document.querySelector('.hamburger');
const mobile_nav = document.querySelector('.mobile_nav');

if (hamburger && mobile_nav) {
    hamburger.addEventListener('click', function (){
        mobile_nav.classList.toggle('is-active');
    });
}

document.addEventListener("DOMContentLoaded", () => {
    
    fetch("data.json")
        .then(response => response.json())
        .then(data => {
            document.querySelector("#newsletterHeading").textContent =data.newsletter.heading;
            document.querySelector("#newsletterSubheading").textContent =data.newsletter.subheading;
            document.querySelector("#newsletterLegend").textContent =data.newsletter.formlegend;
            document.querySelector("#newsletterFirstName").textContent =data.newsletter.firstNameLabel;
            document.querySelector("#newsletterLastName").textContent =data.newsletter.lastNameLabel;
            document.querySelector("#newsletterEmail").textContent =data.newsletter.emailLabel;
            document.querySelector("#newsletterMessage").textContent =data.newsletter.messageLabel;
        })
        .catch(error => console.error(error));
});