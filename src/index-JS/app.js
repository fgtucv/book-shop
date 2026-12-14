import { currentAccount } from "../accounts.js";
import { getCategoryApi } from "./service/getCategoryApi.js";
import { createCetegoryList } from "./createHtml/createCetegoryList.js";
import { createBookList } from "./createHtml/createBookList.js";
import { getBookApi } from "./service/getBookapi.js";
import { closeModal } from "./modal/phoneModal.js";
import { buildHeader } from "./createHtml/buildHeader.js";
import { inicalization } from "./modal/phoneModal.js";

const openButtonLoginInPhone = document.querySelector(".phone__open-button");

const account = currentAccount();
if (account) buildHeader(account);

getCategory();

function getCategory() {
    getCategoryApi().then((data) => {
        createCetegoryList(data)
    });
};

getBookApi('https://books-backend.p.goit.global/books/top-books').then((data) => {
    createBookList(data, true);
});

openButtonLoginInPhone.addEventListener("click", () => {
    closeModal()
});

inicalization();
