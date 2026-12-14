import { currentAccount } from "../accounts.js";
import { getCategoryApi } from "./service/getCategoryApi.js";
import { createCetegoryList } from "./createHtml/createCetegoryList.js";
import { showCategory } from "./operation/changeCtagory.js";
import { closeModal } from "./modal/phoneModal.js";
import { buildHeader } from "./createHtml/buildHeader.js";
import { inicalization } from "./modal/phoneModal.js";

const openButtonLoginInPhone = document.querySelector(".phone__open-button");

const account = currentAccount();
if (account) buildHeader(account);

getCategoryApi().then(data => {
    if (Array.isArray(data)) createCetegoryList(data);
});

showCategory("All categories");

openButtonLoginInPhone.addEventListener("click", () => {
    closeModal()
});

inicalization();
