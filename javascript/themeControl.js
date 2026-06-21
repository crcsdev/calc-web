function setColors(colorScheme) {

    document.documentElement.setAttribute("data-theme", colorScheme);

    const rootStyle      = getComputedStyle(document.documentElement);
    const actualBgColor  = rootStyle.getPropertyValue('--bg');
    const metaThemeColor = documment.querySelector('meta[name="theme-color]');
    if (metaThemeColor && atualBgColor) {
        metaThemeColor.setAttribute('content', actualBgColor);
    }

    localStorage.setItem('colorScheme', colorScheme);
    closePopup();

}