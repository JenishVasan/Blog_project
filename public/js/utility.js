
// Utility script for handling UI interactions, form validations, etc.
document.addEventListener('DOMContentLoaded', () => {
    // Add any global initialization here

    // Example: Auto-dismiss alerts after 5 seconds
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            const closeBtn = alert.querySelector('.btn-close');
            if (closeBtn) closeBtn.click();
        }, 5000);
    });
});
