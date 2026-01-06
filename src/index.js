import {pageLoad} from "./homepage-content.js";
import {menuLoad} from "./menu.js";
import {contactLoad} from "./contact.js";
import "./style.css";
const container = document.querySelector("#content");
console.log("Hello");
pageLoad();

function loadContent(event) {
    container.innerHTML = "";

    switch (event.target.textContent){
        case "Home": pageLoad();
        break;
        case "Menu": menuLoad();
        break;
        case "Contact Info": contactLoad();
        break;
    }
}

const btn = document.querySelector("nav");
btn.addEventListener("click", loadContent);
