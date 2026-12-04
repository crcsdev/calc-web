import { historyButton, themeButton } from "./Sgvs.js";

const headerContainer = document.getElementById('headerContainer');
const htmlDocument = document.documentElement;

export function buttonHandler(button) {
    if (button === themeButton) {
        const themeIdentifier = htmlDocument.getAttribute("data-theme") === "dark";
        if (themeIdentifier) {
            htmlDocument.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
        } else if (!themeIdentifier) {
            htmlDocument.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
        }
    }
};

export function injectButtons() {
    const headerButton = [
        // historyButton,
        themeButton
    ].map((Svg) => {
        const Button = document.createElement("button");
        Button.innerHTML = Svg;
        Button.addEventListener("click", () => {
            buttonHandler(Svg);
        });
        return Button;
    });

    headerContainer.append(...headerButton);
};
