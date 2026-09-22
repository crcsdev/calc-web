const menuButton = document.getElementById('menuButton');
const popups = {
    mainMenu: document.getElementById('mainMenu'),
    historyPopup: document.getElementById('historyPopup'),
    colorCards: document.getElementById('colorCards'),
    mathExplanations: document.getElementById('mathExplanations'),
    aboutUs: document.getElementById('aboutUs'),
};

export function openPopup(popupId) {
    const popup = popups[popupId];
    if (!popup) return;
    popup.classList.toggle('active');
}