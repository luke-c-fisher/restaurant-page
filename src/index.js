import "./styles.css";
import { loadContent } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

const homePage = document.querySelector(".home");
const menuPage = document.querySelector(".menu");
const aboutPage = document.querySelector(".about");
const divContent = document.getElementById("content");


loadContent(divContent);

homePage.addEventListener('click', () => {
    divContent.innerHTML = '';
    loadContent(divContent);
})

menuPage.addEventListener('click', () => {
    divContent.innerHTML = '';
    loadMenu(divContent);
});

aboutPage.addEventListener('click', () => {
    divContent.innerHTML = '';
    loadAbout(divContent);
});



