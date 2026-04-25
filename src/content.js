import spaghetti from "./images/spaghetti.jpg";
import "./styles.css";

export function loadContent() {
    const divContent = document.getElementById('content');
    divContent.classList.add('content-background');

    const foodImage = document.createElement('img');
    foodImage.classList.add('image-sizing');

    foodImage.src = spaghetti;


    divContent.appendChild(foodImage);
};



