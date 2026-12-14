let t,e,o,a,l,i,n,s;function c(t,e,o,a){Object.defineProperty(t,e,{get:o,set:a,enumerable:!0,configurable:!0})}var r="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:"undefined"!=typeof global?global:{},d={},u={},h=r.parcelRequireb734;null==h&&((h=function(t){if(t in d)return d[t].exports;if(t in u){var e=u[t];delete u[t];var o={id:t,exports:{}};return d[t]=o,e.call(o.exports,o,o.exports),o.exports}var a=Error("Cannot find module '"+t+"'");throw a.code="MODULE_NOT_FOUND",a}).register=function(t,e){u[t]=e},r.parcelRequireb734=h);var _=h.register;_("fX9QV",function(t,e){function o(){return JSON.parse(localStorage.getItem("book-shop:accounts")||"[]")}function a(){return o().find(t=>t.active)}function l(t){let e=o().filter(e=>e.email!==t.email);t.active&&e.forEach(t=>t.active=!1),e.push(t),localStorage.setItem("book-shop:accounts",JSON.stringify(e))}function i(t,e,a,i){e=e.toLowerCase();let n=o().find(t=>t.email===e);if(i){if(n)throw Error("This email is already registered.");let o=JSON.parse(localStorage.getItem("book-shop:profile:"+e));l({name:t,email:e,password:a,cards:o?.cards||[],active:!0})}else{if(!n||n.name!==t||n.password!==a)throw Error("Incorrect name, email or password.");n.active=!0,l(n)}}function n(){let t=a();t&&(t.active=!1,l(t))}c(t.exports,"currentAccount",function(){return a}),c(t.exports,"saveAccount",function(){return l}),c(t.exports,"authenticate",function(){return i}),c(t.exports,"signOut",function(){return n})}),_("gdWc9",function(t,e){let o,a;c(t.exports,"inicalization",function(){return r}),c(t.exports,"closeModal",function(){return u});var l=h("fX9QV");let i=document.querySelector(".phone-bacdrop"),n=document.querySelector(".phoneLogin-bacdrop"),s=document.querySelector(".phoneLogin__account-name"),r=function(){o=document.querySelector(".header__menu-button"),a=document.querySelector(".phone__close-button"),(null!==o||null!==a)&&(o.addEventListener("click",d),a.addEventListener("click",u))};function d(){(0,l.currentAccount)()?(0,l.currentAccount)()&&(n.classList.remove("is-hidden"),s.textContent=(0,l.currentAccount)().name):i.classList.remove("is-hidden"),o.style.display="none",a.style.display="flex"}function u(){(0,l.currentAccount)()?(0,l.currentAccount)()&&n.classList.add("is-hidden"):i.classList.add("is-hidden"),o.style.display="flex",a.style.display="none"}}),_("fXlgs",function(t,e){let o=document.querySelectorAll(".support__item"),a=document.querySelector(".support__scroll-button"),l=document.querySelector(".support__scroll-icon");a.addEventListener("click",function(){let t=0;o.forEach(e=>{t<=2?e.classList.toggle("no-showe"):t>5&&e.classList.toggle("no-showe"),t+=1}),o[0].classList.contains("no-showe")?l.style.transform="rotate(180deg)":l.style.transform="rotate(0deg)"})}),_("3QkRd",function(t,e){var o=h("fX9QV");let a=document.querySelector(".header__exit-button");function l(){try{(0,o.signOut)(),location.replace("./index.html")}catch(t){alert(t.message)}}document.querySelector(".header__account-button")?.addEventListener("click",()=>{a.classList.toggle("is-hidden")}),a?.addEventListener("click",l),document.querySelector(".phoneLogin__exit-button")?.addEventListener("click",l)});var m=h("fX9QV");const p=async()=>{try{return await fetch("https://books-backend.p.goit.global/books/category-list").then(t=>t.json())}catch(t){return t}},b=document.querySelector(".category__list"),g=document.querySelector(".magazine");function k(t,e=!1){if(!Array.isArray(t)){g.innerHTML='<li class="magazine__notice" role="status">Could not load books. Please try again later.</li>';return}if(!e&&0===t.length){g.innerHTML=`
            <li class="magazine__notice" role="status">
                <strong>No books in this category yet.</strong>
                Try another category or browse all books.
            </li>`;return}let o="";!1===e?o=t.map(t=>`
        <li class="magazine__item" id="${t._id}" data-img="${t.book_image}" data-description="${t.description}" data-type="${t.list_name}" data-author="${t.author}" data-title="${t.title}" data-amazon="${t.buy_links[0].url}" data-aplle="${t.buy_links[1].url}">
            <img class="magazine__img" src="${t.book_image}" alt="${t.description}">
            <h3 class="magazine__book-name">${t.title}</h3>
            <h4 class="magazine__book-author">${t.author}</h4>
        </li>`).join(""):!0===e&&(o=t.map(t=>t.books.length>=5?`
                <li class="magazine__item">
                    <h2 class="magazine__type-title">${t.list_name}</h2>
                    <ul class="magazine__book-list">
                        <li class="magazine__item" id="${t.books[0]._id}" data-img="${t.books[0].book_image}" data-description="${t.books[0].description}" data-type="${t.books[0].list_name}" data-author="${t.books[0].author}" data-title="${t.books[0].title}" data-amazon="${t.books[0].buy_links[0].url}" data-aplle="${t.books[0].buy_links[1].url}">
                            <img class="magazine__img" src="${t.books[0].book_image}" alt="1">
                            <h3 class="magazine__book-name">${t.books[0].title}</h3>
                            <h4 class="magazine__book-author">${t.books[0].author}</h4>
                        </li>
                        <li class="magazine__item" id="${t.books[1]._id}" data-img="${t.books[1].book_image}" data-description="${t.books[1].description}" data-type="${t.books[1].list_name}" data-author="${t.books[1].author}" data-title="${t.books[1].title}" data-amazon="${t.books[1].buy_links[0].url}" data-aplle="${t.books[1].buy_links[1].url}">
                            <img class="magazine__img" src="${t.books[1].book_image}" alt="1">
                            <h3 class="magazine__book-name">${t.books[1].title}</h3>
                            <h4 class="magazine__book-author">${t.books[1].author}</h4>
                        </li>
                        <li class="magazine__item" id="${t.books[2]._id}" data-img="${t.books[2].book_image}" data-description="${t.books[2].description}" data-type="${t.books[2].list_name}" data-author="${t.books[2].author}" data-title="${t.books[2].title}" data-amazon="${t.books[2].buy_links[0].url}" data-aplle="${t.books[2].buy_links[1].url}">
                            <img class="magazine__img" src="${t.books[2].book_image}" alt="1">
                            <h3 class="magazine__book-name">${t.books[2].title}</h3>
                            <h4 class="magazine__book-author">${t.books[2].author}</h4>
                        </li>
                        <li class="magazine__item" id="${t.books[3]._id}" data-img="${t.books[3].book_image}" data-description="${t.books[3].description}" data-type="${t.books[3].list_name}" data-author="${t.books[3].author}" data-title="${t.books[3].title}" data-amazon="${t.books[3].buy_links[0].url}" data-aplle="${t.books[3].buy_links[1].url}">
                            <img class="magazine__img" src="${t.books[3].book_image}" alt="1">
                            <h3 class="magazine__book-name">${t.books[3].title}</h3>
                            <h4 class="magazine__book-author">${t.books[3].author}</h4>
                        </li>
                        <li class="magazine__item" id="${t.books[4]._id}" data-img="${t.books[4].book_image}" data-description="${t.books[4].description}" data-type="${t.books[4].list_name}" data-author="${t.books[4].author}" data-title="${t.books[4].title}" data-amazon="${t.books[4].buy_links[0].url}" data-aplle="${t.books[4].buy_links[1].url}">
                            <img class="magazine__img" src="${t.books[4].book_image}" alt="1">
                            <h3 class="magazine__book-name">${t.books[4].title}</h3>
                            <h4 class="magazine__book-author">${t.books[4].author}</h4>
                        </li>
                    </ul>
                    <button data-type="${t.list_name}" type="button" class="magazine__button">SEE MORE</button>
                </li>`:"").join("")),g.innerHTML=o}const v=async t=>{try{return await fetch(`${t}`).then(t=>t.json())}catch(t){return t}};var f=h("gdWc9");const y=document.querySelector(".header"),z=document.querySelector(".phone__open-button"),$=(0,m.currentAccount)();$&&(y.innerHTML=`<div class="container">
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
        </div>`,y.querySelector(".header__account-name").textContent=$.name),p().then(t=>{let e;e="",e=t.map(t=>`
        <li class="category__item">
            <span class="category__span">${t.list_name}</span>
        </li>`).join(""),b.insertAdjacentHTML("beforeend",e)}),v("https://books-backend.p.goit.global/books/top-books").then(t=>{k(t,!0)}),z.addEventListener("click",()=>{(0,f.closeModal)()}),(0,f.inicalization)();const M=document.querySelector(".category__list"),S=document.querySelector(".shop_title");document.querySelector(".magazine__book-list"),M.addEventListener("click",function(t){let e=t.target;if(!e.classList.contains("active")){if(!1!==e.parentNode.classList.contains("category__item"))if("All categories"===e.textContent)document.querySelector(".active").classList.remove("active"),e.classList.add("active"),S.innerHTML="Best Sellers <span class='shop_title-purpure'>magazine</span>",v("https://books-backend.p.goit.global/books/top-books").then(t=>{k(t,!0)});else{document.querySelector(".active").classList.remove("active"),e.classList.add("active");let t=e.textContent.split(" ");S.innerHTML=`${t.slice(0,-1).join(" ")} <span class="shop_title-purpure">${t.at(-1)}</span>`,v(`https://books-backend.p.goit.global/books/category?category=${e.textContent}`).then(t=>{k(t)})}}}),h("fXlgs"),h("3QkRd");const L=document.querySelector(".magazine"),F=document.querySelector(".shop_title");L.addEventListener("click",function(t){let e=t.target;if(e.classList.contains("magazine__button")){v(`https://books-backend.p.goit.global/books/category?category=${e.getAttribute("data-type")}`).then(t=>{k(t)});let t=e.getAttribute("data-type").split(" ");F.innerHTML=`${t.slice(0,-1).join(" ")} <span class="shop_title-purpure">${t.at(-1)}</span>`}});var m=h("fX9QV");const q=document.querySelector(".login-modal__close-button"),x=document.querySelector(".phone__open-button"),w=document.querySelector(".header__open-button"),A=document.querySelector(".login-modal__submit-button"),E=document.querySelector(".login-modal-bacdrop"),T=document.querySelector(".login-modal__change-type"),j=document.querySelector("#name"),C=document.querySelector("#email"),O=document.querySelector("#password");(0,m.currentAccount)()||(w.addEventListener("click",B),x.addEventListener("click",B)),q.addEventListener("click",function(){E.classList.add("is-hidden")}),A.form.addEventListener("submit",function(t){t.preventDefault();let e=j.value.trim(),o=C.value.trim();if(!e||!o||!O.value)return void alert("Enter your name, email and password.");try{(0,m.authenticate)(e,o,O.value,"singup"===N),location.reload()}catch(t){alert(t.message)}}),T.addEventListener("click",function(t){let e=t.target,o=document.querySelector(".active-modal");e.matches(".login-modal__type-button")&&e!==o&&e!==o&&(e.classList.add("active-modal"),o.classList.remove("active-modal"),N=e.id,A.textContent=e.textContent)});let N="singup";function B(){E.classList.remove("is-hidden")}h("gdWc9");var m=h("fX9QV");const H=document.querySelector(".magazine"),I=document.querySelector(".addModal-backdrop"),J=document.querySelector(".addModal__close-button"),Q=document.querySelector(".addModal__button"),X=document.querySelector(".addModal__img"),V=document.querySelector(".addModal__title"),R=document.querySelector(".addModal__text"),D=document.querySelector(".addModal__name");function U(){I.classList.add("is-hidden")}H.addEventListener("click",function(c){let r=c.target.parentNode;r.classList.contains("magazine__item")&&""!==r.id&&(X.src=r.getAttribute("data-img"),V.textContent=r.getAttribute("data-title"),R.textContent=r.getAttribute("data-description"),D.textContent=r.getAttribute("data-author"),t=r.getAttribute("data-img"),e=r.getAttribute("data-title"),o=r.getAttribute("data-description"),a=r.getAttribute("data-author"),l=r.id,s=r.getAttribute("data-type"),i=r.getAttribute("data-amazon"),n=r.getAttribute("data-aplle"),I.classList.remove("is-hidden"))}),J.addEventListener("click",U),Q.addEventListener("click",function(){if((0,m.currentAccount)()){let c={id:l,imgUrl:t,title:e,text:o,type:s,authorName:a,amazonBuyLink:i,aplleBookBuyLink:n},r=(0,m.currentAccount)();r.cards.push(c),(0,m.saveAccount)(r),I.classList.add("is-hidden")}else B(),U()});const W=document.querySelector(".header__switch-input"),P=document.querySelector(".dark-style"),G=document.querySelector(".addModal__amazon-logo");localStorage.setItem("Theme",JSON.stringify(!1)),W.addEventListener("click",()=>{!0===JSON.parse(localStorage.getItem("Theme"))?(P.innerHTML="",G.innerHTML=`<path fill="#a7a7a7" style="fill: var(--color3, #a7a7a7)"
        d="M65.763 25c-6.154 4.536-15.073 6.956-22.753 6.956-10.768 0-20.462-3.983-27.796-10.607-0.576-0.521-0.060-1.231 0.631-0.825 7.915 4.605 17.701 7.375 27.809 7.375 6.818 0 14.317-1.411 21.213-4.338 1.042-0.443 1.913 0.682 0.894 1.438z">
    </path>
    <path fill="#a7a7a7" style="fill: var(--color3, #a7a7a7)"
        d="M68.322 22.073c-0.784-1.005-5.2-0.475-7.182-0.24-0.604 0.074-0.696-0.452-0.152-0.83 3.517-2.475 9.288-1.761 9.961-0.931 0.673 0.834-0.175 6.619-3.48 9.38-0.507 0.424-0.991 0.198-0.765-0.364 0.742-1.853 2.406-6.006 1.618-7.016z">
    </path>
    <path fill="#202020" style="fill: var(--color4, #202020)"
        d="M61.278 3.529v-2.406c0-0.364 0.277-0.608 0.608-0.608h10.773c0.346 0 0.622 0.249 0.622 0.608v2.060c-0.005 0.346-0.295 0.797-0.811 1.512l-5.582 7.97c2.074-0.051 4.264 0.258 6.145 1.318 0.424 0.24 0.539 0.59 0.572 0.936v2.568c0 0.35-0.387 0.761-0.793 0.549-3.314-1.738-7.716-1.927-11.381 0.018-0.373 0.203-0.765-0.203-0.765-0.553v-2.438c0-0.392 0.005-1.060 0.396-1.655l6.467-9.274h-5.628c-0.346 0-0.622-0.244-0.622-0.604z">
    </path>
    <path fill="#202020" style="fill: var(--color4, #202020)"
        d="M21.982 18.542h-3.277c-0.313-0.023-0.562-0.258-0.585-0.558v-16.82c0-0.337 0.281-0.604 0.631-0.604h3.056c0.318 0.014 0.572 0.258 0.595 0.562v2.199h0.060c0.797-2.125 2.296-3.116 4.315-3.116 2.051 0 3.333 0.991 4.255 3.116 0.793-2.125 2.595-3.116 4.527-3.116 1.374 0 2.876 0.567 3.794 1.839 1.037 1.415 0.825 3.471 0.825 5.273l-0.005 10.616c0 0.337-0.281 0.608-0.632 0.608h-3.273c-0.327-0.023-0.59-0.286-0.59-0.608v-8.915c0-0.71 0.065-2.48-0.092-3.153-0.244-1.129-0.977-1.447-1.927-1.447-0.793 0-1.623 0.53-1.959 1.378s-0.304 2.268-0.304 3.222v8.915c0 0.337-0.281 0.608-0.631 0.608h-3.273c-0.332-0.023-0.59-0.286-0.59-0.608l-0.005-8.915c0-1.876 0.309-4.637-2.019-4.637-2.355 0-2.263 2.692-2.263 4.637v8.915c0 0.337-0.281 0.608-0.631 0.608z">
    </path>
    <path fill="#202020" style="fill: var(--color4, #202020)"
        d="M82.556 0.205c4.863 0 7.495 4.176 7.495 9.486 0 5.13-2.909 9.201-7.495 9.201-4.775 0-7.375-4.176-7.375-9.38 0-5.236 2.632-9.307 7.375-9.307zM82.584 3.639c-2.415 0-2.568 3.291-2.568 5.342 0 2.056-0.032 6.444 2.54 6.444 2.54 0 2.66-3.54 2.66-5.697 0-1.42-0.060-3.116-0.489-4.462-0.369-1.171-1.102-1.627-2.143-1.627z">
    </path>
    <path fill="#202020" style="fill: var(--color4, #202020)"
        d="M96.357 18.542h-3.264c-0.327-0.023-0.59-0.286-0.59-0.608l-0.005-16.825c0.028-0.309 0.3-0.549 0.632-0.549h3.038c0.286 0.014 0.521 0.207 0.585 0.47v2.572h0.060c0.917-2.3 2.203-3.397 4.467-3.397 1.47 0 2.904 0.53 3.826 1.982 0.857 1.346 0.857 3.609 0.857 5.236v10.588c-0.037 0.295-0.309 0.53-0.632 0.53h-3.287c-0.3-0.023-0.549-0.244-0.581-0.53v-9.136c0-1.839 0.212-4.531-2.051-4.531-0.797 0-1.53 0.535-1.895 1.346-0.461 1.028-0.521 2.051-0.521 3.185v9.058c-0.005 0.337-0.29 0.608-0.641 0.608z">
    </path>
    <path fill="#202020" style="fill: var(--color4, #202020)"
        d="M52.691 10.508v-0.71c-2.369 0-4.872 0.507-4.872 3.3 0 1.415 0.733 2.374 1.991 2.374 0.922 0 1.747-0.567 2.268-1.489 0.645-1.134 0.613-2.199 0.613-3.476zM55.996 18.496c-0.217 0.194-0.53 0.207-0.774 0.078-1.088-0.903-1.281-1.323-1.881-2.185-1.798 1.835-3.070 2.383-5.402 2.383-2.757 0-4.905-1.701-4.905-5.107 0-2.66 1.443-4.471 3.494-5.356 1.779-0.784 4.264-0.922 6.163-1.139v-0.424c0-0.779 0.060-1.701-0.396-2.374-0.401-0.604-1.166-0.853-1.839-0.853-1.249 0-2.365 0.641-2.637 1.968-0.055 0.295-0.272 0.585-0.567 0.599l-3.181-0.341c-0.267-0.060-0.562-0.277-0.489-0.687 0.733-3.854 4.213-5.015 7.329-5.015 1.595 0 3.678 0.424 4.937 1.632 1.595 1.489 1.443 3.476 1.443 5.638v5.107c0 1.535 0.636 2.208 1.235 3.038 0.212 0.295 0.258 0.65-0.009 0.871-0.668 0.558-1.858 1.595-2.512 2.176l-0.009-0.009z">
    </path>
    <path fill="#202020" style="fill: var(--color4, #202020)"
        d="M9.725 10.508v-0.71c-2.369 0-4.872 0.507-4.872 3.3 0 1.415 0.733 2.374 1.991 2.374 0.922 0 1.747-0.567 2.268-1.489 0.645-1.134 0.613-2.199 0.613-3.476zM13.030 18.496c-0.217 0.194-0.53 0.207-0.774 0.078-1.088-0.903-1.281-1.323-1.881-2.185-1.798 1.835-3.070 2.383-5.402 2.383-2.756 0-4.905-1.701-4.905-5.107 0-2.66 1.443-4.471 3.494-5.356 1.779-0.784 4.264-0.922 6.163-1.139v-0.424c0-0.779 0.060-1.701-0.396-2.374-0.401-0.604-1.166-0.853-1.839-0.853-1.249 0-2.365 0.641-2.637 1.968-0.055 0.295-0.272 0.585-0.567 0.599l-3.181-0.341c-0.267-0.060-0.562-0.277-0.489-0.687 0.733-3.854 4.213-5.015 7.329-5.015 1.595 0 3.678 0.424 4.937 1.632 1.595 1.489 1.443 3.476 1.443 5.638v5.107c0 1.535 0.636 2.208 1.235 3.038 0.212 0.295 0.258 0.65-0.009 0.871-0.668 0.558-1.858 1.595-2.512 2.176l-0.009-0.009z">
    </path>`,localStorage.setItem("Theme",JSON.stringify(!1))):!1===JSON.parse(localStorage.getItem("Theme"))&&(localStorage.setItem("Theme",JSON.stringify(!0)),G.innerHTML=`<path fill="rgb(255, 255, 255)" style="fill: var(--color3,rgb(255, 255, 255))"
                        d="M65.763 25c-6.154 4.536-15.073 6.956-22.753 6.956-10.768 0-20.462-3.983-27.796-10.607-0.576-0.521-0.060-1.231 0.631-0.825 7.915 4.605 17.701 7.375 27.809 7.375 6.818 0 14.317-1.411 21.213-4.338 1.042-0.443 1.913 0.682 0.894 1.438z">
                    </path>
                    <path fill="rgb(255, 255, 255)" style="fill: var(--color3,rgb(255, 255, 255))"
                        d="M68.322 22.073c-0.784-1.005-5.2-0.475-7.182-0.24-0.604 0.074-0.696-0.452-0.152-0.83 3.517-2.475 9.288-1.761 9.961-0.931 0.673 0.834-0.175 6.619-3.48 9.38-0.507 0.424-0.991 0.198-0.765-0.364 0.742-1.853 2.406-6.006 1.618-7.016z">
                    </path>
                    <path fill="rgb(255, 255, 255)" style="fill: var(--color4,rgb(255, 255, 255))"
                        d="M61.278 3.529v-2.406c0-0.364 0.277-0.608 0.608-0.608h10.773c0.346 0 0.622 0.249 0.622 0.608v2.060c-0.005 0.346-0.295 0.797-0.811 1.512l-5.582 7.97c2.074-0.051 4.264 0.258 6.145 1.318 0.424 0.24 0.539 0.59 0.572 0.936v2.568c0 0.35-0.387 0.761-0.793 0.549-3.314-1.738-7.716-1.927-11.381 0.018-0.373 0.203-0.765-0.203-0.765-0.553v-2.438c0-0.392 0.005-1.060 0.396-1.655l6.467-9.274h-5.628c-0.346 0-0.622-0.244-0.622-0.604z">
                    </path>
                    <path fill="rgb(255, 255, 255)" style="fill: var(--color4,rgb(255, 255, 255))"
                        d="M21.982 18.542h-3.277c-0.313-0.023-0.562-0.258-0.585-0.558v-16.82c0-0.337 0.281-0.604 0.631-0.604h3.056c0.318 0.014 0.572 0.258 0.595 0.562v2.199h0.060c0.797-2.125 2.296-3.116 4.315-3.116 2.051 0 3.333 0.991 4.255 3.116 0.793-2.125 2.595-3.116 4.527-3.116 1.374 0 2.876 0.567 3.794 1.839 1.037 1.415 0.825 3.471 0.825 5.273l-0.005 10.616c0 0.337-0.281 0.608-0.632 0.608h-3.273c-0.327-0.023-0.59-0.286-0.59-0.608v-8.915c0-0.71 0.065-2.48-0.092-3.153-0.244-1.129-0.977-1.447-1.927-1.447-0.793 0-1.623 0.53-1.959 1.378s-0.304 2.268-0.304 3.222v8.915c0 0.337-0.281 0.608-0.631 0.608h-3.273c-0.332-0.023-0.59-0.286-0.59-0.608l-0.005-8.915c0-1.876 0.309-4.637-2.019-4.637-2.355 0-2.263 2.692-2.263 4.637v8.915c0 0.337-0.281 0.608-0.631 0.608z">
                    </path>
                    <path fill="rgb(255, 255, 255)" style="fill: var(--color4,rgb(255, 255, 255))"
                        d="M82.556 0.205c4.863 0 7.495 4.176 7.495 9.486 0 5.13-2.909 9.201-7.495 9.201-4.775 0-7.375-4.176-7.375-9.38 0-5.236 2.632-9.307 7.375-9.307zM82.584 3.639c-2.415 0-2.568 3.291-2.568 5.342 0 2.056-0.032 6.444 2.54 6.444 2.54 0 2.66-3.54 2.66-5.697 0-1.42-0.060-3.116-0.489-4.462-0.369-1.171-1.102-1.627-2.143-1.627z">
                    </path>
                    <path fill="rgb(255, 255, 255)" style="fill: var(--color4,rgb(255, 255, 255))"
                        d="M96.357 18.542h-3.264c-0.327-0.023-0.59-0.286-0.59-0.608l-0.005-16.825c0.028-0.309 0.3-0.549 0.632-0.549h3.038c0.286 0.014 0.521 0.207 0.585 0.47v2.572h0.060c0.917-2.3 2.203-3.397 4.467-3.397 1.47 0 2.904 0.53 3.826 1.982 0.857 1.346 0.857 3.609 0.857 5.236v10.588c-0.037 0.295-0.309 0.53-0.632 0.53h-3.287c-0.3-0.023-0.549-0.244-0.581-0.53v-9.136c0-1.839 0.212-4.531-2.051-4.531-0.797 0-1.53 0.535-1.895 1.346-0.461 1.028-0.521 2.051-0.521 3.185v9.058c-0.005 0.337-0.29 0.608-0.641 0.608z">
                    </path>
                    <path fill="rgb(255, 255, 255)" style="fill: var(--color4,rgb(255, 255, 255))"
                        d="M52.691 10.508v-0.71c-2.369 0-4.872 0.507-4.872 3.3 0 1.415 0.733 2.374 1.991 2.374 0.922 0 1.747-0.567 2.268-1.489 0.645-1.134 0.613-2.199 0.613-3.476zM55.996 18.496c-0.217 0.194-0.53 0.207-0.774 0.078-1.088-0.903-1.281-1.323-1.881-2.185-1.798 1.835-3.070 2.383-5.402 2.383-2.757 0-4.905-1.701-4.905-5.107 0-2.66 1.443-4.471 3.494-5.356 1.779-0.784 4.264-0.922 6.163-1.139v-0.424c0-0.779 0.060-1.701-0.396-2.374-0.401-0.604-1.166-0.853-1.839-0.853-1.249 0-2.365 0.641-2.637 1.968-0.055 0.295-0.272 0.585-0.567 0.599l-3.181-0.341c-0.267-0.060-0.562-0.277-0.489-0.687 0.733-3.854 4.213-5.015 7.329-5.015 1.595 0 3.678 0.424 4.937 1.632 1.595 1.489 1.443 3.476 1.443 5.638v5.107c0 1.535 0.636 2.208 1.235 3.038 0.212 0.295 0.258 0.65-0.009 0.871-0.668 0.558-1.858 1.595-2.512 2.176l-0.009-0.009z">
                    </path>
                    <path fill="rgb(255, 255, 255)" style="fill: var(--color4,rgb(255, 255, 255))"
                        d="M9.725 10.508v-0.71c-2.369 0-4.872 0.507-4.872 3.3 0 1.415 0.733 2.374 1.991 2.374 0.922 0 1.747-0.567 2.268-1.489 0.645-1.134 0.613-2.199 0.613-3.476zM13.030 18.496c-0.217 0.194-0.53 0.207-0.774 0.078-1.088-0.903-1.281-1.323-1.881-2.185-1.798 1.835-3.070 2.383-5.402 2.383-2.756 0-4.905-1.701-4.905-5.107 0-2.66 1.443-4.471 3.494-5.356 1.779-0.784 4.264-0.922 6.163-1.139v-0.424c0-0.779 0.060-1.701-0.396-2.374-0.401-0.604-1.166-0.853-1.839-0.853-1.249 0-2.365 0.641-2.637 1.968-0.055 0.295-0.272 0.585-0.567 0.599l-3.181-0.341c-0.267-0.060-0.562-0.277-0.489-0.687 0.733-3.854 4.213-5.015 7.329-5.015 1.595 0 3.678 0.424 4.937 1.632 1.595 1.489 1.443 3.476 1.443 5.638v5.107c0 1.535 0.636 2.208 1.235 3.038 0.212 0.295 0.258 0.65-0.009 0.871-0.668 0.558-1.858 1.595-2.512 2.176l-0.009-0.009z">
                    </path>`,P.innerHTML=".header {background-color: #111; border: 2px solid #FFF;} .header__logo-span {    color: #F3F3F3;} .header__nav-item {background: none;} .active-nav-item {background: #EAC645}.header__nav-link {color: #FFF;} .header__nav-icon {fill: #ffffff;} .category__span {color: rgba(255, 255, 255, 0.60);} .active {color: #EAC645;} .shop_title {color: #FFF;} .magazine__book-name {color: #FFF;} .magazine__button {color: #FFF;} body {background-color: #202024;} .login-modal {border: 2px solid #F6F6F6;background: #202024;} .login-modal__close-icon {stroke: #FFF;} .login-modal__input {border: 2px solid #F6F6F6;background: transparent;} .login-modal__input::placeholder {color: #F6F6F6;} .login-modal__email-icon {stroke: #FFF;} .login-modal__password-icon {stroke: #FFF;} .login-modal__submit-button {color: #000;background: #F6F6F6;} .login-modal__type-button {color: rgba(246, 246, 246, 0.50);} .addModal {border: 2px solid #FFF;background: #202024;} .header__menu-icon { stroke:rgb(255, 255, 255); } .phone__close-icon { stroke:rgb(255, 255, 255); } .addModal__close-icon {stroke: #FFF;} .addModal__title {color: #FFF;} .addModal__name {color: #B4AFAF;} .addModal__text {color: #FFF;}.addModal__button {color: #FFF;}")});
//# sourceMappingURL=book-shop.63eff9b3.js.map
