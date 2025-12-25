import { loadPrograms } from "./programs.js";
import { FormValidator } from "./form-validator.js";
import { loadReviews } from './reviews.js';
import { Modal } from "./modal.js";

const burger = document.getElementById("burger");
const sidebar = document.getElementById("sidebar");
const sidebarClose = document.getElementById("sidebarClose");
const switcher = document.querySelector('.switcher');
const switcherButton = document.querySelector('.switch__button');
const switchContract = document.querySelector('.switch__contract');
const switchBudget = document.querySelector('.switch__budget');
const budget = document.querySelector('.budget');
const contract = document.querySelector('.contract');
let isActive = false;


loadPrograms();
loadReviews();

document
    .getElementById('review-button')
    .addEventListener('click', () => {
        const modal = new Modal();
        const template = document.getElementById('feedbackFormTemplate');
        const content = template.content.cloneNode(true);

        modal.open(content);

        modal
            .getContentRoot()
            .querySelectorAll('form[data-validate]')
            .forEach(form => new FormValidator(form));
    });

document
    .querySelectorAll('form[data-validate]')
    .forEach(form => new FormValidator(form));

switcherButton.addEventListener('click', () => {
    if (!isActive) {
        switcher.classList.add('isActive');
        switchBudget.classList.remove('selected');
        switchContract.classList.add('selected');
        budget.classList.add('hidden');
        contract.classList.remove('hidden');
        isActive = true;
    } else {
        switchBudget.classList.add('selected');
        switchContract.classList.remove('selected');
        switcher.classList.remove('isActive');
        budget.classList.remove('hidden');
        contract.classList.add('hidden');
        isActive = false;
    }
});

var prevScrollpos = window.pageYOffset;
window.onscroll = function() {
  var currentScrollPos = window.pageYOffset;
  if (prevScrollpos > currentScrollPos) {
    document.querySelector(".header__content").style.top = "0";
  } else {
    document.querySelector(".header__content").style.top = "-150px";
  }
  prevScrollpos = currentScrollPos;
}

document.querySelectorAll(".accordion__header").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".accordion__item");
    const icon = button.querySelector(".accordion__icon");

    const isOpen = item.classList.contains("accordion__item--open");

    document.querySelectorAll(".accordion__item").forEach((el) => {
      el.classList.remove("accordion__item--open");
      el.querySelector(".accordion__icon").textContent = "+";
    });

    if (!isOpen) {
      item.classList.add("accordion__item--open");
      icon.textContent = "−";
    }
  });
});

burger.addEventListener("click", () => {
    sidebar.classList.add("active");
});

sidebarClose.addEventListener("click", () => {
    sidebar.classList.remove("active");
});

window.addEventListener("click", (e) => {
    if (!sidebar.contains(e.target) && !burger.contains(e.target)) {
        sidebar.classList.remove("active");
    }
});