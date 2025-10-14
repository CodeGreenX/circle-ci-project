document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('actionButton');
    const messageContainer = document.getElementById('messageContainer');

    // Ensure both elements exist before adding the event listener
    if (button && messageContainer) {
        button.addEventListener('click', () => {
            messageContainer.textContent = 'Success! The button was clicked.';
        });
    }
});