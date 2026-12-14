import { getBookApi } from "../service/getBookapi.js";
import { createBookList } from "../createHtml/createBookList.js";

const categoryList = document.querySelector(".category__list");
const categoryTitle = document.querySelector(".shop_title");
let lastRequest = 0;

categoryList.addEventListener("click", event => {
    const item = event.target.closest(".category__span");
    if (item) showCategory(item.textContent.trim());
});

export async function showCategory(name) {
    const request = ++lastRequest;
    const all = name === "All categories";
    categoryList.querySelectorAll(".category__span").forEach(item => {
        item.classList.toggle("active", item.textContent.trim() === name);
    });

    const words = (all ? "Best Sellers magazine" : name).split(" ");
    const accent = document.createElement("span");
    accent.className = "shop_title-purpure";
    accent.textContent = words.pop();
    categoryTitle.replaceChildren(words.join(" ") + " ", accent);

    const path = all ? "top-books" : "category?category=" + encodeURIComponent(name);
    const data = await getBookApi("https://books-backend.p.goit.global/books/" + path);
    if (request === lastRequest) createBookList(data, all);
}
