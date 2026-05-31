// Get browser information
function getBrowserInfo() {
    // Language
    const language = navigator.language || navigator.userLanguage;
    document.getElementById('language').textContent = language;

    // Internet connection status
    const isOnline = navigator.onLine ? 'Online' : 'Offline';
    document.getElementById('internet').textContent = isOnline;

    // Cookies enabled
    const cookiesEnabled = navigator.cookieEnabled ? 'Enabled' : 'Disabled';
    document.getElementById('cookies').textContent = cookiesEnabled;

    // Platform
    const platform = navigator.platform;
    document.getElementById('platform').textContent = platform;
}

// Run on page load
document.addEventListener('DOMContentLoaded', getBrowserInfo);

// Update online/offline status in real-time
window.addEventListener('online', () => {
    document.getElementById('internet').textContent = 'Online';
});

window.addEventListener('offline', () => {
    document.getElementById('internet').textContent = 'Offline';
});
