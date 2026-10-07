window.addEventListener('DOMContentLoaded', () => {
      const colorScheme = localStorage.getItem('colorScheme');
      document.documentElement.setAttribute("data-theme", colorScheme);
      const rootStyle = getComputedStyle(document.documentElement);
      const actualBgColor = rootStyle.getPropertyValue('--bg');
      const metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (metaThemeColor && actualBgColor) {
        metaThemeColor.setAttribute('content', actualBgColor);
      }
    })

function setColors(colorScheme) {
    document.documentElement.setAttribute("data-theme", colorScheme);
    const rootStyle = getComputedStyle(document.documentElement);
    const actualBgColor = rootStyle.getPropertyValue('--bg');
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor && actualBgColor) {
        metaThemeColor.setAttribute('content', actualBgColor);
    }
    localStorage.setItem('colorScheme', colorScheme);
}