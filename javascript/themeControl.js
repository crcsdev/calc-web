function setColors(colorScheme) {

    document.documentElement.setAttribute("data-theme", colorScheme);
    localStorage.setItem('colorScheme', colorScheme);
    closePopup();

}