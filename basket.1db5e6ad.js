let t;function e(t,e,i,o){Object.defineProperty(t,e,{get:i,set:o,enumerable:!0,configurable:!0})}var i="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:"undefined"!=typeof global?global:{},o={},n={},s=i.parcelRequireb734;null==s&&((s=function(t){if(t in o)return o[t].exports;if(t in n){var e=n[t];delete n[t];var i={id:t,exports:{}};return o[t]=i,e.call(i.exports,i,i.exports),i.exports}var s=Error("Cannot find module '"+t+"'");throw s.code="MODULE_NOT_FOUND",s}).register=function(t,e){n[t]=e},i.parcelRequireb734=s);var l=s.register;l("fX9QV",function(t,i){function o(){return JSON.parse(localStorage.getItem("book-shop:accounts")||"[]")}function n(){return o().find(t=>t.active)}function s(t){let e=o().filter(e=>e.email!==t.email);t.active&&e.forEach(t=>t.active=!1),e.push(t),localStorage.setItem("book-shop:accounts",JSON.stringify(e))}function l(t,e,i,n){e=e.toLowerCase();let l=o().find(t=>t.email===e);if(n){if(l)throw Error("This email is already registered.");let o=JSON.parse(localStorage.getItem("book-shop:profile:"+e));s({name:t,email:e,password:i,cards:o?.cards||[],active:!0})}else{if(!l||l.name!==t||l.password!==i)throw Error("Incorrect name, email or password.");l.active=!0,s(l)}}function a(){let t=n();t&&(t.active=!1,s(t))}e(t.exports,"currentAccount",function(){return n}),e(t.exports,"saveAccount",function(){return s}),e(t.exports,"authenticate",function(){return l}),e(t.exports,"signOut",function(){return a})}),l("gdWc9",function(t,i){let o,n;e(t.exports,"inicalization",function(){return d}),e(t.exports,"closeModal",function(){return h});var l=s("fX9QV");let a=document.querySelector(".phone-bacdrop"),c=document.querySelector(".phoneLogin-bacdrop"),r=document.querySelector(".phoneLogin__account-name"),d=function(){o=document.querySelector(".header__menu-button"),n=document.querySelector(".phone__close-button"),(null!==o||null!==n)&&(o.addEventListener("click",u),n.addEventListener("click",h))};function u(){(0,l.currentAccount)()?(0,l.currentAccount)()&&(c.classList.remove("is-hidden"),r.textContent=(0,l.currentAccount)().name):a.classList.remove("is-hidden"),o.style.display="none",n.style.display="flex"}function h(){(0,l.currentAccount)()?(0,l.currentAccount)()&&c.classList.add("is-hidden"):a.classList.add("is-hidden"),o.style.display="flex",n.style.display="none"}}),l("fXlgs",function(t,e){let i=document.querySelectorAll(".support__item"),o=document.querySelector(".support__scroll-button"),n=document.querySelector(".support__scroll-icon");o.addEventListener("click",function(){let t=0;i.forEach(e=>{t<=2?e.classList.toggle("no-showe"):t>5&&e.classList.toggle("no-showe"),t+=1}),i[0].classList.contains("no-showe")?n.style.transform="rotate(180deg)":n.style.transform="rotate(0deg)"})}),l("3QkRd",function(t,e){var i=s("fX9QV");let o=document.querySelector(".header__exit-button");function n(){try{(0,i.signOut)(),location.replace("./index.html")}catch(t){alert(t.message)}}document.querySelector(".header__account-button")?.addEventListener("click",()=>{o.classList.toggle("is-hidden")}),o?.addEventListener("click",n),document.querySelector(".phoneLogin__exit-button")?.addEventListener("click",n)}),l("PxqqJ",function(t,i){e(t.exports,"setupTheme",function(){return o});function o(t){let e=document.querySelector(".header__switch-input");if(!e)return;let i=document.querySelector(".dark-style");function o(){i.textContent=e.checked?t:""}e.checked="true"===localStorage.getItem("Theme"),o(),e.addEventListener("change",()=>{localStorage.setItem("Theme",String(e.checked)),o()})}});var a=s("fX9QV");const c=document.querySelector(".header"),r=document.querySelector(".shoping-list__list"),d=document.querySelector(".shoping-list__pagination-list"),u=document.querySelector("body");var h=s("gdWc9");const p=document.querySelector(".shoping-list__pagination-div"),_=document.querySelector(".shoping-list"),f=(0,a.currentAccount)();if(f?(c.innerHTML=`<div class="container">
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
                <li class="header__nav-item">
                    <a href="./index.html" class="header__nav-link">Home</a>
                </li>
                <li class="header__nav-item active-nav-item">
                    <a class="header__nav-link active-nav-link" href="./basket.html">Shopping list</a>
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
        </div>`,c.querySelector(".header__account-name").textContent=f.name,(0,h.inicalization)()):location.replace("./index.html"),f?.cards.length){let t,e=1;p.addEventListener("click",function(t){let o=t.target;if(o.classList.contains("shoping-list__pagination-button")&&!o.disabled){if(o.classList.contains("shoping-list__pagination-number"))e=Number(o.textContent);else if(o.classList.contains("shoping-list__pagination-back-too"))e=1;else if(o.classList.contains("shoping-list__pagination-back"))e=Math.max(1,e-1);else if(o.classList.contains("shoping-list__pagination-forward"))e=Math.min(i,e+1);else if(o.classList.contains("shoping-list__pagination-forward-too"))e=i;else if(o.classList.contains("shoping-list__pagination-ellipsis"))return;g()}});let i=Math.ceil(f.cards.length/3);function g(){let t=(e-1)*3;r.innerHTML=f.cards.slice(t,t+3).map(t=>`
    <li class="shoping-list__item" data-id="${t.id}" data-img="${t.imgUrl}" data-description="${t.text}" data-type="${t.type}" data-author="${t.authorName}" data-title="${t.title}" data-amazon="${t.amazonBuyLink}" data-aplle="${t.aplleBookBuyLink}">
                        <img src="${t.imgUrl}" alt="${t.text}" class="shoping-list__img">
                        <div class="shoping-list__info-div">
                            <h2 class="shoping-list__info-title">${t.title}</h2>
                            <h3 class="shoping-list__info-type">${t.type}</h3>
                            <p class="shoping-list__info-text">${t.text}</p>
                            <h3 class="shoping-list__info-author">${t.authorName}</h3>
                        </div>
                        <button type="button" class="shoping-list__delet-button">
                            <svg class="shoping-list__delet-icon" viewBox="0 0 32 32">
                                <path stroke-linejoin="round" stroke-linecap="round" stroke-miterlimit="4" stroke-width="2.6667" d="M12 4h8M4 8h24M25.333 8l-0.935 14.026c-0.14 2.104-0.21 3.156-0.665 3.954-0.4 0.702-1.004 1.267-1.731 1.62-0.826 0.4-1.881 0.4-3.99 0.4h-4.025c-2.109 0-3.163 0-3.99-0.4-0.727-0.353-1.331-0.917-1.731-1.62-0.455-0.798-0.525-1.85-0.665-3.954l-0.935-14.026M13.333 14v6.667M18.667 14v6.667"></path>
                            </svg>
                        </button>
                        <a href="${t.amazonBuyLink}"
                            class="shoping-list__amazon">
                            <svg viewBox="0 0 106 32" class="shoping-list__amazon-icon">
                               <<path fill="#a7a7a7" style="fill: var(--color3, #a7a7a7)" d="M65.763 25c-6.154 4.536-15.073 6.956-22.753 6.956-10.768 0-20.462-3.983-27.796-10.607-0.576-0.521-0.060-1.231 0.631-0.825 7.915 4.605 17.701 7.375 27.809 7.375 6.818 0 14.317-1.411 21.213-4.338 1.042-0.443 1.913 0.682 0.894 1.438z"></path>
                                <path fill="#a7a7a7" style="fill: var(--color3, #a7a7a7)" d="M68.322 22.073c-0.784-1.005-5.2-0.475-7.182-0.24-0.604 0.074-0.696-0.452-0.152-0.83 3.517-2.475 9.288-1.761 9.961-0.931 0.673 0.834-0.175 6.619-3.48 9.38-0.507 0.424-0.991 0.198-0.765-0.364 0.742-1.853 2.406-6.006 1.618-7.016z"></path>
                                <path fill="#202020" style="fill: var(--color4, #202020)" d="M61.278 3.529v-2.406c0-0.364 0.277-0.608 0.608-0.608h10.773c0.346 0 0.622 0.249 0.622 0.608v2.060c-0.005 0.346-0.295 0.797-0.811 1.512l-5.582 7.97c2.074-0.051 4.264 0.258 6.145 1.318 0.424 0.24 0.539 0.59 0.572 0.936v2.568c0 0.35-0.387 0.761-0.793 0.549-3.314-1.738-7.716-1.927-11.381 0.018-0.373 0.203-0.765-0.203-0.765-0.553v-2.438c0-0.392 0.005-1.060 0.396-1.655l6.467-9.274h-5.628c-0.346 0-0.622-0.244-0.622-0.604z"></path>
                                <path fill="#202020" style="fill: var(--color4, #202020)" d="M21.982 18.542h-3.277c-0.313-0.023-0.562-0.258-0.585-0.558v-16.82c0-0.337 0.281-0.604 0.631-0.604h3.056c0.318 0.014 0.572 0.258 0.595 0.562v2.199h0.060c0.797-2.125 2.296-3.116 4.315-3.116 2.051 0 3.333 0.991 4.255 3.116 0.793-2.125 2.595-3.116 4.527-3.116 1.374 0 2.876 0.567 3.794 1.839 1.037 1.415 0.825 3.471 0.825 5.273l-0.005 10.616c0 0.337-0.281 0.608-0.632 0.608h-3.273c-0.327-0.023-0.59-0.286-0.59-0.608v-8.915c0-0.71 0.065-2.48-0.092-3.153-0.244-1.129-0.977-1.447-1.927-1.447-0.793 0-1.623 0.53-1.959 1.378s-0.304 2.268-0.304 3.222v8.915c0 0.337-0.281 0.608-0.631 0.608h-3.273c-0.332-0.023-0.59-0.286-0.59-0.608l-0.005-8.915c0-1.876 0.309-4.637-2.019-4.637-2.355 0-2.263 2.692-2.263 4.637v8.915c0 0.337-0.281 0.608-0.631 0.608z"></path>
                                <path fill="#202020" style="fill: var(--color4, #202020)" d="M82.556 0.205c4.863 0 7.495 4.176 7.495 9.486 0 5.13-2.909 9.201-7.495 9.201-4.775 0-7.375-4.176-7.375-9.38 0-5.236 2.632-9.307 7.375-9.307zM82.584 3.639c-2.415 0-2.568 3.291-2.568 5.342 0 2.056-0.032 6.444 2.54 6.444 2.54 0 2.66-3.54 2.66-5.697 0-1.42-0.060-3.116-0.489-4.462-0.369-1.171-1.102-1.627-2.143-1.627z"></path>
                                <path fill="#202020" style="fill: var(--color4, #202020)" d="M96.357 18.542h-3.264c-0.327-0.023-0.59-0.286-0.59-0.608l-0.005-16.825c0.028-0.309 0.3-0.549 0.632-0.549h3.038c0.286 0.014 0.521 0.207 0.585 0.47v2.572h0.060c0.917-2.3 2.203-3.397 4.467-3.397 1.47 0 2.904 0.53 3.826 1.982 0.857 1.346 0.857 3.609 0.857 5.236v10.588c-0.037 0.295-0.309 0.53-0.632 0.53h-3.287c-0.3-0.023-0.549-0.244-0.581-0.53v-9.136c0-1.839 0.212-4.531-2.051-4.531-0.797 0-1.53 0.535-1.895 1.346-0.461 1.028-0.521 2.051-0.521 3.185v9.058c-0.005 0.337-0.29 0.608-0.641 0.608z"></path>
                                <path fill="#202020" style="fill: var(--color4, #202020)" d="M52.691 10.508v-0.71c-2.369 0-4.872 0.507-4.872 3.3 0 1.415 0.733 2.374 1.991 2.374 0.922 0 1.747-0.567 2.268-1.489 0.645-1.134 0.613-2.199 0.613-3.476zM55.996 18.496c-0.217 0.194-0.53 0.207-0.774 0.078-1.088-0.903-1.281-1.323-1.881-2.185-1.798 1.835-3.070 2.383-5.402 2.383-2.757 0-4.905-1.701-4.905-5.107 0-2.66 1.443-4.471 3.494-5.356 1.779-0.784 4.264-0.922 6.163-1.139v-0.424c0-0.779 0.060-1.701-0.396-2.374-0.401-0.604-1.166-0.853-1.839-0.853-1.249 0-2.365 0.641-2.637 1.968-0.055 0.295-0.272 0.585-0.567 0.599l-3.181-0.341c-0.267-0.060-0.562-0.277-0.489-0.687 0.733-3.854 4.213-5.015 7.329-5.015 1.595 0 3.678 0.424 4.937 1.632 1.595 1.489 1.443 3.476 1.443 5.638v5.107c0 1.535 0.636 2.208 1.235 3.038 0.212 0.295 0.258 0.65-0.009 0.871-0.668 0.558-1.858 1.595-2.512 2.176l-0.009-0.009z"></path>
                                <path fill="#202020" style="fill: var(--color4, #202020)" d="M9.725 10.508v-0.71c-2.369 0-4.872 0.507-4.872 3.3 0 1.415 0.733 2.374 1.991 2.374 0.922 0 1.747-0.567 2.268-1.489 0.645-1.134 0.613-2.199 0.613-3.476zM13.030 18.496c-0.217 0.194-0.53 0.207-0.774 0.078-1.088-0.903-1.281-1.323-1.881-2.185-1.798 1.835-3.070 2.383-5.402 2.383-2.756 0-4.905-1.701-4.905-5.107 0-2.66 1.443-4.471 3.494-5.356 1.779-0.784 4.264-0.922 6.163-1.139v-0.424c0-0.779 0.060-1.701-0.396-2.374-0.401-0.604-1.166-0.853-1.839-0.853-1.249 0-2.365 0.641-2.637 1.968-0.055 0.295-0.272 0.585-0.567 0.599l-3.181-0.341c-0.267-0.060-0.562-0.277-0.489-0.687 0.733-3.854 4.213-5.015 7.329-5.015 1.595 0 3.678 0.424 4.937 1.632 1.595 1.489 1.443 3.476 1.443 5.638v5.107c0 1.535 0.636 2.208 1.235 3.038 0.212 0.295 0.258 0.65-0.009 0.871-0.668 0.558-1.858 1.595-2.512 2.176l-0.009-0.009z"></path>
                            </svg>
                        </a>
                        <a href="${t.aplleBookBuyLink}" class="shoping-list__aplle-book">
                            <svg viewBox="0 0 32 32" class="addModal__apple-books-icon">
                                <path fill="#a7a7a7" style="fill: var(--color1, #a7a7a7)" d="M20.352 1.6c2.88 0 4.352 0 5.888 0.48 1.696 0.608 3.040 1.952 3.648 3.648 0.512 1.568 0.512 3.008 0.512 5.92v8.704c0 2.88 0 4.352-0.48 5.888-0.608 1.696-1.952 3.040-3.648 3.648-1.568 0.512-3.008 0.512-5.92 0.512h-8.704c-2.88 0-4.352 0-5.888-0.48-1.696-0.64-3.040-1.984-3.68-3.68-0.48-1.536-0.48-2.976-0.48-5.888v-8.704c0-2.88 0-4.352 0.48-5.888 0.64-1.696 1.984-3.040 3.68-3.68 1.536-0.48 2.976-0.48 5.888-0.48h8.704z"></path>
                                <path fill="#ffffff" style="fill: var(--color2, #ffffff)" d="M6.4 10.496s0.928-2.4 4.672-2.4c3.712 0 4.704 3.136 4.704 3.136v13.44s-1.184-3.584-4.672-3.584c-2.528 0-4.32 1.632-4.32 1.632-0.192 0.16-0.384 0.064-0.384-0.192v-12.032zM25.6 10.496v12c0 0.256-0.16 0.352-0.384 0.192 0 0-1.792-1.632-4.32-1.632-3.456 0-4.64 3.584-4.64 3.584v-13.44s0.96-3.136 4.704-3.136c3.712 0 4.64 2.432 4.64 2.432z"></path>
                            </svg>
                        </a>
                    </li>`).join(""),r.querySelectorAll('a[href=""]').forEach(t=>t.remove()),function(t,e){let i,o,n;d.innerHTML="";let s=Math.ceil(t/3),l=[],a=!1;if(u.offsetWidth<768&&s>3?(i=2,a=!0):i=3,l.push(`<li class="shoping-list__pagination-item">
            <button type="button" class="shoping-list__pagination-button shoping-list__pagination-back-too" ${1===e?"disabled":""}>&#8249;&#8249;</button>
        </li>`),l.push(`<li class="shoping-list__pagination-item">
            <button type="button" class="shoping-list__pagination-button shoping-list__pagination-back" ${1===e?"disabled":""}>&#8249;</button>
        </li>`),s<=i&&!a)o=1,n=s;else if(u.offsetWidth<768&&a)s<=3?(o=1,n=s):(1===e?(o=1,n=2):e===s?(o=s-1,n=s):(o=e-1,n=e),o>1&&l.push(`<li class="shoping-list__pagination-item">
                        <button id="buffer" type="button" class="shoping-list__pagination-button shoping-list__pagination-ellipsis" disabled>...</button>
                    </li>`));else{let t=Math.floor(i/2);o=e-t,n=e+t,o<1&&(o=1,n=i),n>s&&(n=s,o=s-i+1),o<1&&(o=1),o>1&&l.push(`<li class="shoping-list__pagination-item">
                    <button id="buffer" type="button" class="shoping-list__pagination-button shoping-list__pagination-ellipsis" disabled>...</button>
                </li>`)}for(let t=o;t<=n;t++)l.push(`<li class="shoping-list__pagination-item">
                <button id="page-${t}" type="button" class="shoping-list__pagination-button shoping-list__pagination-number ${t===e?"active-number":""}">${t}</button>
            </li>`);n<s&&(u.offsetWidth<768&&a?1===o&&e<s?l.push(`<li class="shoping-list__pagination-item">
                        <button id="buffer" type="button" class="shoping-list__pagination-button shoping-list__pagination-ellipsis" disabled>...</button>
                    </li>`):e!==s&&s>2&&1!==o&&l.push(`<li class="shoping-list__pagination-item">
                        <button id="buffer" type="button" class="shoping-list__pagination-button shoping-list__pagination-ellipsis" disabled>...</button>
                    </li>`):u.offsetWidth>=768&&l.push(`<li class="shoping-list__pagination-item">
                    <button id="buffer" type="button" class="shoping-list__pagination-button shoping-list__pagination-ellipsis" disabled>...</button>
                </li>`)),l.push(`<li class="shoping-list__pagination-item">
            <button type="button" class="shoping-list__pagination-button shoping-list__pagination-forward" ${e===s?"disabled":""}>&#8250;</button>
        </li>`),l.push(`<li class="shoping-list__pagination-item">
            <button type="button" class="shoping-list__pagination-button shoping-list__pagination-forward-too" ${e===s?"disabled":""}>&#8250;&#8250;</button>
        </li>`),d.insertAdjacentHTML("beforeend",l.join(""))}(f.cards.length,e)}g(),window.addEventListener("resize",()=>{clearTimeout(t),t=setTimeout(()=>{g()},250)})}else _.innerHTML=`<h2 class="shoping-list__main-title">Shopping <span class="purpure">List</span></h2>
                         <div class="buffer-div">
                            <h2 class="buffer-text">This page is empty, add some books and proceed to order.</h2>
                            <div class="buffer-img"> </div>
                         </div>`;s("fXlgs"),s("3QkRd"),s("gdWc9"),(0,s("PxqqJ").setupTheme)(`
.header{background-color: #111; border: 2px solid #FFF;}
.header__logo-span {color: #F3F3F3;}
.header__nav-item {background: none;}
.active-nav-item {background: #EAC645}
.header__nav-link {color:#FFF;}
.header__nav-icon {fill: #ffffff;}
body {background-color: #202024;}
.shoping-list__main-title { color: #ffffff;}
.shoping-list__item {background: #111;}
.shoping-list__info-title {color: #FFF;}
.shoping-list__info-text {color: #FFF;}
.deletModal {border: 2px solid #FFF;background: #202024;}
.deletModal__close-icon {stroke: #FFF;}
.deletModal__title {color: #FFF;}
.deletModal__name {color: #B4AFAF;}
.deletModal__text {color: #FFF;}
.deletModal__button {color: #FFF;}
.buffer-text{color: rgba(255, 255, 255, 0.60);}
.addModal__amazon-logo, .deletModal__amazon-logo, .shoping-list__amazon-icon {filter: brightness(0) invert(1);}
.header__menu-icon, .phone__close-icon {stroke: white;}
`);var a=s("fX9QV");const v=document.querySelector(".shoping-list__list"),b=document.querySelector(".deletModal-backdrop"),m=document.querySelector(".deletModal__close-button"),y=document.querySelector(".deletModal__button"),k=document.querySelector(".deletModal__img"),M=document.querySelector(".deletModal__title"),x=document.querySelector(".deletModal__text"),L=document.querySelector(".deletModal__name");v?.addEventListener("click",function(e){let i=e.target.closest(".shoping-list__delet-button");if(!i)return;let o=i.closest(".shoping-list__item");k.src=o.getAttribute("data-img"),M.textContent=o.getAttribute("data-title"),x.textContent=o.getAttribute("data-description"),L.textContent=o.getAttribute("data-author"),t=o.getAttribute("data-id"),b.classList.remove("is-hidden")}),m.addEventListener("click",function(){b.classList.add("is-hidden")}),y.addEventListener("click",function(){let e=(0,a.currentAccount)(),i=e.cards.findIndex(e=>e.id===t);-1!==i&&(e.cards.splice(i,1),(0,a.saveAccount)(e),location.reload())});
//# sourceMappingURL=basket.1db5e6ad.js.map
