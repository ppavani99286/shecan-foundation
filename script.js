const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

  counter.innerText = "0";

  const updateCounter = () => {

    const target = +counter.getAttribute("data-target");

    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target){

      counter.innerText = `${Math.ceil(current + increment)}`;

      setTimeout(updateCounter,20);

    }else{

      counter.innerText = target + "+";

    }

  };

  updateCounter();

});
// FAQ Accordion

document.addEventListener("DOMContentLoaded", () => {

  const faqBoxes = document.querySelectorAll(".faq-box");

  faqBoxes.forEach(box => {

    box.addEventListener("click", () => {

      box.classList.toggle("active");

    });

  });

});
// Dark Mode

const darkBtn = document.querySelector(".dark-mode-toggle");

darkBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

});
// Scroll Progress Bar

window.addEventListener("scroll", () => {

  let scrollTop = document.documentElement.scrollTop;

  let scrollHeight =
  document.documentElement.scrollHeight -
  document.documentElement.clientHeight;

  let progress = (scrollTop / scrollHeight) * 100;

  document.querySelector(".progress-bar")
  .style.width = progress + "%";

});
// Loader

window.addEventListener("load", () => {

  document.querySelector(".loader")
  .style.opacity = "0";

  setTimeout(() => {

    document.querySelector(".loader")
    .style.display = "none";

  },1000);

});
// Volunteer Form

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Thank you for joining our mission!");

  form.reset();

});
// Contact Form

const contactForm =
document.querySelector(".contact-form");

if(contactForm){

  contactForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Message Sent Successfully!");

    contactForm.reset();

  });

}