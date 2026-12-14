let e,t,o,a,n,i,l,s;function r(e,t,o,a){Object.defineProperty(e,t,{get:o,set:a,enumerable:!0,configurable:!0})}var c="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:"undefined"!=typeof global?global:{},d={},u={},_=c.parcelRequireb734;null==_&&((_=function(e){if(e in d)return d[e].exports;if(e in u){var t=u[e];delete u[e];var o={id:e,exports:{}};return d[e]=o,t.call(o.exports,o,o.exports),o.exports}var a=Error("Cannot find module '"+e+"'");throw a.code="MODULE_NOT_FOUND",a}).register=function(e,t){u[e]=t},c.parcelRequireb734=_);var m=_.register;m("fX9QV",function(e,t){function o(){return JSON.parse(localStorage.getItem("book-shop:accounts")||"[]")}function a(){return o().find(e=>e.active)}function n(e){let t=o().filter(t=>t.email!==e.email);e.active&&t.forEach(e=>e.active=!1),t.push(e),localStorage.setItem("book-shop:accounts",JSON.stringify(t))}function i(e,t,a,i){t=t.toLowerCase();let l=o().find(e=>e.email===t);if(i){if(l)throw Error("This email is already registered.");let o=JSON.parse(localStorage.getItem("book-shop:profile:"+t));n({name:e,email:t,password:a,cards:o?.cards||[],active:!0})}else{if(!l||l.name!==e||l.password!==a)throw Error("Incorrect name, email or password.");l.active=!0,n(l)}}function l(){let e=a();e&&(e.active=!1,n(e))}r(e.exports,"currentAccount",function(){return a}),r(e.exports,"saveAccount",function(){return n}),r(e.exports,"authenticate",function(){return i}),r(e.exports,"signOut",function(){return l})}),m("gdWc9",function(e,t){let o,a;r(e.exports,"inicalization",function(){return c}),r(e.exports,"closeModal",function(){return u});var n=_("fX9QV");let i=document.querySelector(".phone-bacdrop"),l=document.querySelector(".phoneLogin-bacdrop"),s=document.querySelector(".phoneLogin__account-name"),c=function(){o=document.querySelector(".header__menu-button"),a=document.querySelector(".phone__close-button"),(null!==o||null!==a)&&(o.addEventListener("click",d),a.addEventListener("click",u))};function d(){(0,n.currentAccount)()?(0,n.currentAccount)()&&(l.classList.remove("is-hidden"),s.textContent=(0,n.currentAccount)().name):i.classList.remove("is-hidden"),o.style.display="none",a.style.display="flex"}function u(){(0,n.currentAccount)()?(0,n.currentAccount)()&&l.classList.add("is-hidden"):i.classList.add("is-hidden"),o.style.display="flex",a.style.display="none"}}),m("fXlgs",function(e,t){let o=document.querySelectorAll(".support__item"),a=document.querySelector(".support__scroll-button"),n=document.querySelector(".support__scroll-icon");a.addEventListener("click",function(){let e=0;o.forEach(t=>{e<=2?t.classList.toggle("no-showe"):e>5&&t.classList.toggle("no-showe"),e+=1}),o[0].classList.contains("no-showe")?n.style.transform="rotate(180deg)":n.style.transform="rotate(0deg)"})}),m("3QkRd",function(e,t){var o=_("fX9QV");let a=document.querySelector(".header__exit-button");function n(){try{(0,o.signOut)(),location.replace("./index.html")}catch(e){alert(e.message)}}document.querySelector(".header__account-button")?.addEventListener("click",()=>{a.classList.toggle("is-hidden")}),a?.addEventListener("click",n),document.querySelector(".phoneLogin__exit-button")?.addEventListener("click",n)}),m("PxqqJ",function(e,t){r(e.exports,"setupTheme",function(){return o});function o(e){let t=document.querySelector(".header__switch-input");if(!t)return;let o=document.querySelector(".dark-style");function a(){o.textContent=t.checked?e:""}t.checked="true"===localStorage.getItem("Theme"),a(),t.addEventListener("change",()=>{localStorage.setItem("Theme",String(t.checked)),a()})}});var h=_("fX9QV");const g=async()=>{try{return await fetch("https://books-backend.p.goit.global/books/category-list").then(e=>e.json())}catch(e){return e}},b=document.querySelector(".category__list"),p=async e=>{try{return await fetch(`${e}`).then(e=>e.json())}catch(e){return e}},k=document.querySelector(".magazine"),f=document.querySelector(".category__list"),y=document.querySelector(".shop_title");let v=0;async function $(e){let t=++v,o="All categories"===e;f.querySelectorAll(".category__span").forEach(t=>{t.classList.toggle("active",t.textContent.trim()===e)});let a=(o?"Best Sellers magazine":e).split(" "),n=document.createElement("span");n.className="shop_title-purpure",n.textContent=a.pop(),y.replaceChildren(a.join(" ")+" ",n);let i=o?"top-books":"category?category="+encodeURIComponent(e),l=await p("https://books-backend.p.goit.global/books/"+i);t===v&&function(e,t=!1){if(!Array.isArray(e)){k.innerHTML='<li class="magazine__notice" role="status">Could not load books. Please try again later.</li>';return}if(!t&&0===e.length){k.innerHTML=`
            <li class="magazine__notice" role="status">
                <strong>No books in this category yet.</strong>
                Try another category or browse all books.
            </li>`;return}let o="";!1===t?o=e.map(e=>`
        <li class="magazine__item" id="${e._id}" data-img="${e.book_image}" data-description="${e.description}" data-type="${e.list_name}" data-author="${e.author}" data-title="${e.title}" data-amazon="${e.buy_links?.[0]?.url??""}" data-aplle="${e.buy_links?.[1]?.url??""}">
            <img class="magazine__img" src="${e.book_image}" alt="${e.description}">
            <h3 class="magazine__book-name">${e.title}</h3>
            <h4 class="magazine__book-author">${e.author}</h4>
        </li>`).join(""):!0===t&&(o=e.map(e=>e.books.length>=5?`
                <li class="magazine__item">
                    <h2 class="magazine__type-title">${e.list_name}</h2>
                    <ul class="magazine__book-list">
                        <li class="magazine__item" id="${e.books[0]._id}" data-img="${e.books[0].book_image}" data-description="${e.books[0].description}" data-type="${e.books[0].list_name}" data-author="${e.books[0].author}" data-title="${e.books[0].title}" data-amazon="${e.books[0].buy_links?.[0]?.url??""}" data-aplle="${e.books[0].buy_links?.[1]?.url??""}">
                            <img class="magazine__img" src="${e.books[0].book_image}" alt="1">
                            <h3 class="magazine__book-name">${e.books[0].title}</h3>
                            <h4 class="magazine__book-author">${e.books[0].author}</h4>
                        </li>
                        <li class="magazine__item" id="${e.books[1]._id}" data-img="${e.books[1].book_image}" data-description="${e.books[1].description}" data-type="${e.books[1].list_name}" data-author="${e.books[1].author}" data-title="${e.books[1].title}" data-amazon="${e.books[1].buy_links?.[0]?.url??""}" data-aplle="${e.books[1].buy_links?.[1]?.url??""}">
                            <img class="magazine__img" src="${e.books[1].book_image}" alt="1">
                            <h3 class="magazine__book-name">${e.books[1].title}</h3>
                            <h4 class="magazine__book-author">${e.books[1].author}</h4>
                        </li>
                        <li class="magazine__item" id="${e.books[2]._id}" data-img="${e.books[2].book_image}" data-description="${e.books[2].description}" data-type="${e.books[2].list_name}" data-author="${e.books[2].author}" data-title="${e.books[2].title}" data-amazon="${e.books[2].buy_links?.[0]?.url??""}" data-aplle="${e.books[2].buy_links?.[1]?.url??""}">
                            <img class="magazine__img" src="${e.books[2].book_image}" alt="1">
                            <h3 class="magazine__book-name">${e.books[2].title}</h3>
                            <h4 class="magazine__book-author">${e.books[2].author}</h4>
                        </li>
                        <li class="magazine__item" id="${e.books[3]._id}" data-img="${e.books[3].book_image}" data-description="${e.books[3].description}" data-type="${e.books[3].list_name}" data-author="${e.books[3].author}" data-title="${e.books[3].title}" data-amazon="${e.books[3].buy_links?.[0]?.url??""}" data-aplle="${e.books[3].buy_links?.[1]?.url??""}">
                            <img class="magazine__img" src="${e.books[3].book_image}" alt="1">
                            <h3 class="magazine__book-name">${e.books[3].title}</h3>
                            <h4 class="magazine__book-author">${e.books[3].author}</h4>
                        </li>
                        <li class="magazine__item" id="${e.books[4]._id}" data-img="${e.books[4].book_image}" data-description="${e.books[4].description}" data-type="${e.books[4].list_name}" data-author="${e.books[4].author}" data-title="${e.books[4].title}" data-amazon="${e.books[4].buy_links?.[0]?.url??""}" data-aplle="${e.books[4].buy_links?.[1]?.url??""}">
                            <img class="magazine__img" src="${e.books[4].book_image}" alt="1">
                            <h3 class="magazine__book-name">${e.books[4].title}</h3>
                            <h4 class="magazine__book-author">${e.books[4].author}</h4>
                        </li>
                    </ul>
                    <button data-type="${e.list_name}" type="button" class="magazine__button">SEE MORE</button>
                </li>`:"").join("")),k.innerHTML=o}(l,o)}f.addEventListener("click",e=>{let t=e.target.closest(".category__span");t&&$(t.textContent.trim())});var z=_("gdWc9");const F=document.querySelector(".header"),S=document.querySelector(".phone__open-button"),x=(0,h.currentAccount)();x&&(F.innerHTML=`<div class="container">
            <div class="header__logo-div">
                <svg class="header__logo-icon" viewBox="0 0 32 32">
                    <path fill="#f6f6f6" style="fill: var(--color5, #f6f6f6)" d="M0 0l16.343 16.171 15.657 15.829v-32h-32z"></path>
                    <path fill="#f6f6f6" style="fill: var(--color5, #f6f6f6)" d="M4.457 4.229l11.943 11.829 11.257 11.486h-23.2v-23.314z"></path>
                    <path fill="#4f2ee8" style="fill: var(--color6, #4f2ee8)" d="M27.733 27.618l-11.943-11.829-11.257-11.486h23.2v23.314z"></path>
                    <path fill="#4f2ee8" style="fill: var(--color6, #4f2ee8)" d="M9.257 9.029l13.6 13.6h-13.6v-13.6z"></path>
                    <path fill="#f6f6f6" style="fill: var(--color5, #f6f6f6)" d="M9.257 9.029l13.6 13.6v-13.6h-13.6z"></path>
                </svg>
                <span class="header__logo-span">Bookshelf</span>
            </div>
            <ul class="header__nav-list">
                <li class="header__nav-item active-nav-item">
                    <a href="./index.html" class="header__nav-link active-nav-link">Home</a>
                </li>
                <li class="header__nav-item">
                    <a class="header__nav-link" href="./basket.html">Shopping list</a>
                    <svg class="header__nav-icon" viewBox="0 0 25 32">
                        <path d="M22.808 8.593h-4.444v-1.481c0-1.572-0.624-3.079-1.736-4.19s-2.619-1.736-4.19-1.736c-1.572 0-3.079 0.624-4.19 1.736s-1.736 2.619-1.736 4.19v1.481h-4.444c-0.393 0-0.77 0.156-1.048 0.434s-0.434 0.655-0.434 1.048v16.296c0 1.179 0.468 2.309 1.302 3.143s1.964 1.302 3.143 1.302h14.815c1.179 0 2.309-0.468 3.143-1.302s1.302-1.964 1.302-3.143v-16.296c0-0.393-0.156-0.77-0.434-1.048s-0.655-0.434-1.048-0.434zM9.474 7.111c0-0.786 0.312-1.539 0.868-2.095s1.309-0.868 2.095-0.868c0.786 0 1.539 0.312 2.095 0.868s0.868 1.309 0.868 2.095v1.481h-5.926v-1.481zM21.326 26.37c0 0.393-0.156 0.77-0.434 1.047s-0.655 0.434-1.047 0.434h-14.815c-0.393 0-0.77-0.156-1.048-0.434s-0.434-0.655-0.434-1.047v-14.815h2.963v1.481c0 0.393 0.156 0.77 0.434 1.048s0.655 0.434 1.048 0.434c0.393 0 0.77-0.156 1.048-0.434s0.434-0.655 0.434-1.048v-1.481h5.926v1.481c0 0.393 0.156 0.77 0.434 1.048s0.655 0.434 1.048 0.434c0.393 0 0.77-0.156 1.047-0.434s0.434-0.655 0.434-1.048v-1.481h2.963v14.815z"></path>
                    </svg>
                </li>
            </ul>
            <label class="header__switch">
                <input class="header__switch-input" type="checkbox">
                <span class="header__slider header__round"></span>
            </label>
            <button class="header__menu-button" type="button">
                <svg class="header__menu-icon" viewBox="0 0 32 32">
                    <path stroke-linejoin="round" stroke-linecap="round" stroke-miterlimit="4" stroke-width="2.2857" d="M22.667 13.333h-18.667"></path>
                    <path stroke-linejoin="round" stroke-linecap="round" stroke-miterlimit="4" stroke-width="2.2857" d="M28 8h-24"></path>
                    <path stroke-linejoin="round" stroke-linecap="round" stroke-miterlimit="4" stroke-width="2.2857" d="M28 18.667h-24"></path>
                    <path stroke-linejoin="round" stroke-linecap="round" stroke-miterlimit="4" stroke-width="2.2857" d="M22.667 24h-18.667"></path>
                </svg>
            </button>
            <button class="phone__close-button" type="button">   
                <svg class="phone__close-icon" viewBox="0 0 32 32">
                    <path stroke-linejoin="round" stroke-linecap="round" stroke-miterlimit="4" stroke-width="3.4286" d="M24 8l-16 16M8 8l16 16"></path>
                </svg>
            </button>
            <div class="header__account-div">
                <div class="header__account-avatar-div">
                    <svg class="header__account-avatar" viewBox="0 0 23 32">
                        <path d="M0.303 30.778c0-2.986 1.186-5.85 3.298-7.961s4.975-3.298 7.962-3.298c2.986 0 5.85 1.186 7.962 3.298s3.298 4.975 3.298 7.961h-22.519zM11.563 18.111c-4.666 0-8.444-3.779-8.444-8.444s3.779-8.444 8.444-8.444c4.666 0 8.444 3.779 8.444 8.444s-3.779 8.444-8.444 8.444z"></path>
                    </svg>
                </div>
                <span class="header__account-name"></span>
                <button type="button" class="header__account-button">
                    <svg class="header__account-icon" viewBox="0 0 28 32">
                        <path d="M5.9 11.609h16.513l-7.423 8.391c-0.221 0.25-0.521 0.39-0.834 0.39s-0.613-0.14-0.834-0.39l-7.422-8.391z"></path>
                    </svg>
                </button>
                <button class="header__exit-button is-hidden" type="button">
                Log out
                <svg class="header__exit-icon" viewBox="0 0 32 32">
                    <path stroke-linejoin="round" stroke-linecap="round" stroke-miterlimit="4" stroke-width="3.2" d="M5.333 16h21.333M26.667 16l-8-8M26.667 16l-8 8"></path>
                </svg>
            </button>
            </div>
        </div>`,F.querySelector(".header__account-name").textContent=x.name),g().then(e=>{let t;Array.isArray(e)&&(t="",t=e.map(e=>`
        <li class="category__item">
            <span class="category__span">${e.list_name}</span>
        </li>`).join(""),b.insertAdjacentHTML("beforeend",t))}),$("All categories"),S.addEventListener("click",()=>{(0,z.closeModal)()}),(0,z.inicalization)(),_("fXlgs"),_("3QkRd"),document.querySelector(".magazine").addEventListener("click",e=>{let t=e.target.closest(".magazine__button");t&&$(t.dataset.type)});var h=_("fX9QV");const L=document.querySelector(".login-modal__close-button"),q=document.querySelector(".phone__open-button"),M=document.querySelector(".header__open-button"),w=document.querySelector(".login-modal__submit-button"),A=document.querySelector(".login-modal-bacdrop"),E=document.querySelector(".login-modal__change-type"),C=document.querySelector("#name"),j=document.querySelector("#email"),T=document.querySelector("#password");(0,h.currentAccount)()||(M.addEventListener("click",O),q.addEventListener("click",O)),L.addEventListener("click",function(){A.classList.add("is-hidden")}),w.form.addEventListener("submit",function(e){e.preventDefault();let t=C.value.trim(),o=j.value.trim();if(!t||!o||!T.value)return void alert("Enter your name, email and password.");try{(0,h.authenticate)(t,o,T.value,"singup"===B),location.reload()}catch(e){alert(e.message)}}),E.addEventListener("click",function(e){let t=e.target,o=document.querySelector(".active-modal");t.matches(".login-modal__type-button")&&t!==o&&t!==o&&(t.classList.add("active-modal"),o.classList.remove("active-modal"),B=t.id,w.textContent=t.textContent)});let B="singup";function O(){A.classList.remove("is-hidden")}_("gdWc9");var h=_("fX9QV");const N=document.querySelector(".magazine"),Q=document.querySelector(".addModal-backdrop"),X=document.querySelector(".addModal__close-button"),I=document.querySelector(".addModal__button"),H=document.querySelector(".addModal__img"),R=document.querySelector(".addModal__title"),V=document.querySelector(".addModal__text"),J=document.querySelector(".addModal__name");function P(){Q.classList.add("is-hidden")}N.addEventListener("click",function(r){let c=r.target.parentNode;if(c.classList.contains("magazine__item")&&""!==c.id){H.src=c.getAttribute("data-img"),R.textContent=c.getAttribute("data-title"),V.textContent=c.getAttribute("data-description"),J.textContent=c.getAttribute("data-author"),e=c.getAttribute("data-img"),t=c.getAttribute("data-title"),o=c.getAttribute("data-description"),a=c.getAttribute("data-author"),n=c.id,s=c.getAttribute("data-type"),i=c.getAttribute("data-amazon"),l=c.getAttribute("data-aplle");let r=(0,h.currentAccount)()?.cards.some(e=>e.id===n);I.disabled=!!r,I.textContent=r?"Already in shopping list":"Add to shopping list",Q.classList.remove("is-hidden")}}),X.addEventListener("click",P),I.addEventListener("click",function(){let r=(0,h.currentAccount)();if(r){let c={id:n,imgUrl:e,title:t,text:o,type:s,authorName:a,amazonBuyLink:i,aplleBookBuyLink:l};r.cards.some(e=>e.id===n)||(r.cards.push(c),(0,h.saveAccount)(r)),Q.classList.add("is-hidden")}else O(),P()}),(0,_("PxqqJ").setupTheme)(`
.header {background-color: #111; border: 2px solid #FFF;}
.header__logo-span {    color: #F3F3F3;}
.header__nav-item {background: none;}
.active-nav-item {background: #EAC645}
.header__nav-link {color: #FFF;}
.header__nav-icon {fill: #ffffff;}
.category__span {color: rgba(255, 255, 255, 0.60);}
.active {color: #EAC645;}
.shop_title {color: #FFF;}
.magazine__book-name {color: #FFF;}
.magazine__button {color: #FFF;}
body {background-color: #202024;}
.login-modal {border: 2px solid #F6F6F6;background: #202024;}
.login-modal__close-icon {stroke: #FFF;}
.login-modal__input {border: 2px solid #F6F6F6;background: transparent;}
.login-modal__input::placeholder {color: #F6F6F6;}
.login-modal__email-icon {stroke: #FFF;}
.login-modal__password-icon {stroke: #FFF;}
.login-modal__submit-button {color: #000;background: #F6F6F6;}
.login-modal__type-button {color: rgba(246, 246, 246, 0.50);}
.addModal {border: 2px solid #FFF;background: #202024;}
.addModal__close-icon {stroke: #FFF;}
.addModal__title {color: #FFF;}
.addModal__name {color: #B4AFAF;}
.addModal__text {color: #FFF;}
.addModal__button {color: #FFF;}
.addModal__amazon-logo, .deletModal__amazon-logo, .shoping-list__amazon-icon {filter: brightness(0) invert(1);}
.login-modal__input {color: white;}
.header__menu-icon, .phone__close-icon {stroke: white;}
`);
//# sourceMappingURL=book-shop.8adc4781.js.map
