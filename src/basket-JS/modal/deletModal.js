import { currentAccount, saveAccount } from "../../accounts.js";

const sopingList = document.querySelector(".shoping-list__list");
const bacdrop = document.querySelector(".deletModal-backdrop");
const closeButton = document.querySelector(".deletModal__close-button");
const deletButton = document.querySelector(".deletModal__button");
const img = document.querySelector(".deletModal__img");
const title = document.querySelector(".deletModal__title");
const text = document.querySelector(".deletModal__text");
const name = document.querySelector(".deletModal__name");

sopingList?.addEventListener("click", openModal);
closeButton.addEventListener("click", closeModal);
deletButton.addEventListener("click", deletCard)

let cardId;

function openModal(event) {
    const button = event.target.closest(".shoping-list__delet-button");
    if (!button) return;
    const parentElement = button.closest(".shoping-list__item");

    img.src = parentElement.getAttribute("data-img");
    title.textContent = parentElement.getAttribute("data-title");
    text.textContent = parentElement.getAttribute("data-description");
    name.textContent = parentElement.getAttribute("data-author");

    cardId = parentElement.getAttribute("data-id");

    bacdrop.classList.remove("is-hidden");
}

function closeModal() {
    bacdrop.classList.add("is-hidden");
}

function deletCard() {
    const account = currentAccount();
    const index = account.cards.findIndex(card => card.id === cardId);
    if (index === -1) return;
    account.cards.splice(index, 1);
    saveAccount(account);
    location.reload();
}
