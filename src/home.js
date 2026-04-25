import "./styles.css";

export function loadContent(parent) {
    // const divContent = document.getElementById('content');
    parent.classList.add('content-background');


    const welcomeTxt = document.createElement('div');
    welcomeTxt.textContent =  "Welcome";
    welcomeTxt.classList.add('large-txt');

    const welcomeTxtInfo = document.createElement('p');
    welcomeTxtInfo.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    welcomeTxtInfo.classList.add('reg-txt');

    parent.appendChild(welcomeTxt);
    parent.appendChild(welcomeTxtInfo);
};



