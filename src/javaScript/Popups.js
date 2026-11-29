export const historyStorage = "";

export const Popups = [
    {
        popupId: "historyPopup",
        popupTitle: "History",
        popupContent: historyStorage,
    }
]

export function injectPopups(popupId) {
    if (Popups[{popupId}].includes(popupId)) {}
};
