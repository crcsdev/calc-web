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
    if (popup === historyPopup) {
        popup.classList.toggle('active');
        return;
    }
    if (popup === mainMenu && popup.classList.contains('active')) {
        Object.values(popups).forEach(p => {
            if (p !== popups.historyPopup) {
                p.classList.remove('active');
            }
        });
        return;
    }
    popup.classList.toggle('active');
}