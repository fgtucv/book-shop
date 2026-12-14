import { signOut } from "../../accounts.js";

const exitButton = document.querySelector(".header__exit-button");
document.querySelector(".header__account-button")?.addEventListener("click", () => {
    exitButton.classList.toggle("is-hidden");
});

exitButton?.addEventListener("click", logOut);
document.querySelector(".phoneLogin__exit-button")?.addEventListener("click", logOut);

async function logOut() {
    try {
        await signOut();
        location.replace("./index.html");
    } catch (error) {
        alert(error.message);
    }
}
