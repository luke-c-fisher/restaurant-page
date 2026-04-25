
import spaghetti from "./images/spaghetti.jpg";

export function loadMenu (parent) {

    const menuContent = document.createElement('ul');
    menuContent.textContent = "Veal parmesean";

    menuContent.classList.add('large-txt');

    const foodImage = document.createElement('img');
    foodImage.classList.add('image-sizing');

    foodImage.src = spaghetti;

    parent.appendChild(menuContent);
    parent.appendChild(foodImage);
}