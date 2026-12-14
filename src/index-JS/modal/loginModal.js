import { currentAccount, authenticate } from "../../accounts.js";

const closeButton = document.querySelector(".login-modal__close-button");
const openButtonInPhone = document.querySelector(".phone__open-button");
const openButtonInDesktop = document.querySelector(".header__open-button");
const submitButton = document.querySelector(".login-modal__submit-button");
const bacdrop = document.querySelector(".login-modal-bacdrop");
const modalTypeButtons = document.querySelector(".login-modal__change-type");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

if (!currentAccount()) {
    openButtonInDesktop.addEventListener("click", openModal);
    openButtonInPhone.addEventListener("click", openModal);
}

closeButton.addEventListener("click", closeModal);
submitButton.form.addEventListener("submit", submitInfo);
modalTypeButtons.addEventListener("click", changeModalType)

let modalType = "singup";

export function openModal() {
    bacdrop.classList.remove("is-hidden");
}

export function closeModal() {
    bacdrop.classList.add("is-hidden");
}

function changeModalType(event) {
    const element = event.target;
    const activeModalButton = document.querySelector(".active-modal");

    if (!element.matches(".login-modal__type-button") || element === activeModalButton) {
        return;
    } else if (element !== activeModalButton) {
        element.classList.add("active-modal");
        activeModalButton.classList.remove("active-modal");
        modalType = element.id;
        submitButton.textContent = element.textContent;
    }
}

async function submitInfo(event) {
    event.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    if (!name || !email || !passwordInput.value) {
        alert("Enter your name, email and password.");
        return;
    }
    submitButton.disabled = true;
    try {
        await authenticate(name, email, passwordInput.value, modalType === "singup");
        location.reload();
    } catch (error) {
        alert(error.message);
        submitButton.disabled = false;
    }
}
