document.addEventListener('keydown', function pressedButton(event) {

    if (event.key === 'Enter') {
        showWhatAreClicked(document.getElementById('bEq'));
        return;
    }

    if (event.key === 'Delete' || event.key === 'Escape') {
        showWhatAreClicked(document.getElementById('aC'));
        return;
    }

    if (event.key === 'Backspace') {
        showWhatAreClicked(document.getElementById('c'));
        return;
    }

    if (event.key === '/') {
        showWhatAreClicked(document.getElementById('divide'));
        return;
    }

    if (event.key === '*' || event.key === 'x' || event.key === 'X') {
        showWhatAreClicked(document.getElementById('mul'));
        return;
    }

    document.querySelectorAll('.buttons').forEach((key) => {
        if (event.key === key.textContent) {
            showWhatAreClicked(key);
        }
    })

});