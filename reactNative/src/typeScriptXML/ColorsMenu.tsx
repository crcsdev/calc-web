<div class="popupContainer rightPopups" id="colorCards">
    <div class="popupHeader">
        <button onclick="openPopup('colorCards', event)">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-chevron-right preview-icon">
                <path d="m9 18 6-6-6-6" />
            </svg>
        </button>
        <h2 data-i18n="colors_header">Colors</h2>
    </div>
    <div class="popupContent colorCards">
        <div class="colorCard" onclick="setColors('white')">
            <div class="color" style="background-color: #FFFFFF;"></div>
            <h3 data-i18n="color_white">White</h3>
        </div>
        <div class="colorCard" onclick="setColors('black')">
            <div class="color" style="background-color: #000000;"></div>
            <h3 data-i18n="color_black">Black</h3>
        </div>
        <div class="colorCard" onclick="setColors('blue')">
            <div class="color" style="background-color: #6667AB;"></div>
            <h3 data-i18n="color_blue">Blue</h3>
        </div>
        <div class="colorCard" onclick="setColors('green')">
            <div class="color" style="background-color: #90EE90;"></div>
            <h3 data-i18n="color_green">Green</h3>
        </div>
        <div class="colorCard" onclick="setColors('pink')">
            <div class="color" style="background-color: #FFB6C1;"></div>
            <h3 data-i18n="color_pink">Pink</h3>
        </div>
        <div class="colorCard" onclick="setColors('purple')">
            <div class="color" style="background-color: #CBC3E3;"></div>
            <h3 data-i18n="color_purple">Purple</h3>
        </div>
        <div class="colorCard" onclick="setColors('yellow')">
            <div class="color" style="background-color: #F5DF4D;"></div>
            <h3 data-i18n="color_yellow">Yellow</h3>
        </div>
        <div class="colorCard" onclick="setColors('red')">
            <div class="color" style="background-color: #BB2649;"></div>
            <h3 data-i18n="color_red">Red</h3>
        </div>
    </div>
</div>