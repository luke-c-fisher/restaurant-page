
export function loadAbout (parent) {

    const aboutTitle = document.createElement('div');
    aboutTitle.textContent = "Our story...";

    aboutTitle.classList.add('large-txt');

    const aboutContent = document.createElement('p');
    aboutContent.textContent = "Maybe some other time";

    aboutContent.classList.add('reg-txt');

    
    parent.appendChild(aboutTitle);
    parent.appendChild(aboutContent);
}