import { currentAccount } from "../accounts.js";
import { buildHeader } from "./createHtml/buildHeader.js";
import { buildShopingList } from "./createHtml/buildShopingList.js";
import { buildPaginationList } from "../basket-JS/createHtml/buildPaginationList.js";
import { inicalization } from "../index-JS/modal/phoneModal.js";

const paginationDiv = document.querySelector(".shoping-list__pagination-div");
const section = document.querySelector(".shoping-list")

const account = currentAccount();
if (!account) {
    location.replace("./index.html");
} else {
    buildHeader(account);
    inicalization();
}

if (!account?.cards.length) {
    section.innerHTML = `<h2 class="shoping-list__main-title">Shopping <span class="purpure">List</span></h2>
                         <div class="buffer-div">
                            <h2 class="buffer-text">This page is empty, add some books and proceed to order.</h2>
                            <div class="buffer-img"> </div>
                         </div>`
} else {
    const ITEMS_PER_PAGE = 3;

    let currentPage = 1;

    paginationDiv.addEventListener("click", handlePaginationClick);

    const totalPages = Math.ceil(account.cards.length / ITEMS_PER_PAGE);

    initializePaginationAndShopingList();

    function initializePaginationAndShopingList() {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        buildShopingList(account.cards.slice(start, start + ITEMS_PER_PAGE));
        buildPaginationList(account.cards.length, currentPage);
    }

    function handlePaginationClick(event) {
        const element = event.target;
        if (element.classList.contains("shoping-list__pagination-button") && !element.disabled) {
            if (element.classList.contains("shoping-list__pagination-number")) {
                currentPage = Number(element.textContent);
            } else if (element.classList.contains("shoping-list__pagination-back-too")) {
                currentPage = 1;
            } else if (element.classList.contains("shoping-list__pagination-back")) {
                currentPage = Math.max(1, currentPage - 1);
            } else if (element.classList.contains("shoping-list__pagination-forward")) {
                currentPage = Math.min(totalPages, currentPage + 1);
            } else if (element.classList.contains("shoping-list__pagination-forward-too")) {
                currentPage = totalPages;
            } else if (element.classList.contains("shoping-list__pagination-ellipsis")) {
                return;
            }

            initializePaginationAndShopingList();
        }
    }

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            initializePaginationAndShopingList();
        }, 250);
    });
}
