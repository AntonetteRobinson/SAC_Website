let myForm = document.querySelector("#myForm");
console.log("Form:", myForm);
let myName= document.querySelector("#fname");
let myLastName= document.querySelector("#lname");
let myEmail= document.querySelector("#Email");
let confirmMessage= document.querySelector(".confirmMessage");

if (myForm){
    myForm.addEventListener("submit", function(event){
        event.preventDefault();

        confirmMessage.textContent = 
        `Thank you, ${myName.value} ${myLastName.value}. Your message has been recieved,
        we will contact you at ${myEmail.value}.`;
    });
}
