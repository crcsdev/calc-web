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

:root {
    --bg: #000000;
    --text: #FFFFFF;
}

[data - theme="white"] {
    --bg: #FFFFFF;
    --text: #000000;
}

[data - theme="black"] {
    --bg: #000000;
    --text: #FFFFFF;
}

[data - theme="blue"] {
    --bg: #6667AB;
    --text: #FFFFFF;
}

[data - theme="green"] {
    --bg: #90EE90;
    --text: #000000;
}

[data - theme="pink"] {
    --bg: #FFB6C1;
    --text: #000000;
}

[data - theme="purple"] {
    --bg: #CBC3E3;
    --text: #000000;
}

[data - theme="yellow"] {
    --bg: #F5DF4D;
    --text: #000000;
}

[data - theme="red"] {
    --bg: #BB2649;
    --text: #FFFFFF;
}