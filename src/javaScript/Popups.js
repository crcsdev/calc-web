let historyStorage = "";

const Popups = [
    {
        popupId: "historyPopup",
        popupTitle: "History",
        popupContent: historyStorage,
    }
]

function injectPopups(popupId) {
    if (Popups[{ popupId }].includes(popupId)) { }
};
