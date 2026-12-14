import { showCategory } from "./changeCtagory.js";

document.querySelector(".magazine").addEventListener("click", event => {
    const button = event.target.closest(".magazine__button");
    if (button) showCategory(button.dataset.type);
});
