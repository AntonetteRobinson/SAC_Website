let slideIndex = 1;

let slide1 = document.querySelector(".slide1");
let slide2 = document.querySelector(".slide2");
let slide3 = document.querySelector(".slide3");

let prev = document.querySelector(".prev");
let next = document.querySelector(".next");


let nextPage = function(index){
  if(slideIndex == 3){slideIndex = 1;}
  else{slideIndex++;}

  changeSlide();
}

let prevPage = function(index){
  if(slideIndex == 1){slideIndex = 3;}
  else{slideIndex--;}

  changeSlide();
}

next.addEventListener('click', nextPage);
prev.addEventListener('click', prevPage);


let changeSlide = function()
{
  if(slideIndex == 1)
  {
    slide1.classList.toggle('showSlide');
    if(slide2.classList.contains('showSlide'))
    {
      slide2.classList.toggle('showSlide');
    }
    if(slide3.classList.contains('showSlide'))
    {
      slide3.classList.toggle('showSlide');
    }
  }
  if(slideIndex == 2)
  {
    slide2.classList.toggle('showSlide');
    if(slide1.classList.contains('showSlide'))
    {
      slide1.classList.toggle('showSlide');
    }
    if(slide3.classList.contains('showSlide'))
    {
      slide3.classList.toggle('showSlide');
    }
  }
  if(slideIndex == 3)
  {
    slide3.classList.toggle('showSlide');
    if(slide1.classList.contains('showSlide'))
    {
      slide1.classList.toggle('showSlide');
    }
    if(slide2.classList.contains('showSlide'))
    {
      slide2.classList.toggle('showSlide');
    }
  }
}

const hamburger = document.querySelector('.hamburger');
const mobile_nav = document.querySelector('.mobile_nav');
if (hamburger && mobile_nav) {
    hamburger.addEventListener('click', function (){
        mobile_nav.classList.toggle('is-active');
    });
}


changeSlide();

let JSON = document.querySelector(`#JSON`);


const localJsonFile = "data.json";

document.addEventListener(`DOMContentLoaded`, ()=>{
  fetch(localJsonFile)
  .then(response => response.json())
  .then(responseData =>{
    for (item of responseData.slideshow){

      const img1 = document.createElement('img');
      img1.src =item.img1;
      img1.alt =item.alt1;
      const slideH2_1 = document.querySelector('#slide_titles');
      slideH2_1.textContent = item.slideH2_1;
      slide1.appendChild(img1);

      const img2 = document.createElement('img');
      img2.src =item.img2;
      img2.alt =item.alt2;
      const slideH2_2 = document.querySelector('#slide_titles2');
      slideH2_2.textContent = item.slideH2_2;
      slide2.appendChild(img2);

      const img3 = document.createElement('img');
      img3.src =item.img3;
      img3.alt =item.alt3;
      const slideH2_3 = document.querySelector('#slide_titles3');
      slideH2_3.textContent = item.slideH2_3;
      slide3.appendChild(img3);

      const prev = document.querySelector('.prev');
      prev.textContent = item.prev;
      const next = document.querySelector('.next');
      next.textContent = item.next;
    }
  })
  .catch(error => console.error("Error fetching JSON data:", error));
})

function DarkMode() {
  const isDarkMode = document.body.classList.toggle("DarkMode");
  document.querySelector("#dark-mode-toggle").setAttribute("aria-pressed", isDarkMode);
}
