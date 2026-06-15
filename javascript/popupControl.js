const mainMenu = document.getElementById('mainMenu');
const colorCards = document.getElementById('colorCards');
const mathExplanations = document.getElementById('mathExplanations');

function openPopup(popupId, event) {

    event.stopPropagation();
    menuButton.style.transform = "rotate(90deg)";

    if (popupId === 'mainMenu') {

        if (mainMenu.style.display === 'block') {
            closePopup();
        }

        else {
            mainMenu.style.display = 'block';
        }

    }

    else if (popupId === 'mathExplanations') {
        mathExplanations.style.display = 'block';
    }

    else if (popupId === 'colorCards') {
        colorCards.style.display = 'block';
    }

}

function closePopup() {

    const isOpen = mainMenu.style.display         === 'block' ||
                   colorCards.style.display       === 'block' ||
                   mathExplanations.style.display === 'block';

    if (isOpen) {
        mathExplanations.style.display = 'none';
        colorCards.style.display = 'none';
        mainMenu.style.display = 'none';
        menuButton.style.transform = "rotate(180deg)";
    }

}

document.addEventListener('click', (event) => {

    if (event.target === menuButton) return;

    const clickingInMainMenu         = mainMenu.contains(event.target);
    const clickingInColorCards       = colorCards.contains(event.target);
    const clickingInMathExplanations = mathExplanations.contains(event.target);

    if (!clickingInMainMenu &&
        !clickingInColorCards &&
        !clickingInMathExplanations) {
            closePopup();
    }

})