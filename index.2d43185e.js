document.querySelector(".gallery__list").addEventListener("click",function(t){var e=document.querySelector(".gallery__large-img"),r=t.target.closest(".list-item__link"),l=t.target.closest(".gallery__img");r&&(t.preventDefault(),e.setAttribute("src",r.getAttribute("href")),e.setAttribute("alt",l.getAttribute("alt")))});
//# sourceMappingURL=index.2d43185e.js.map
