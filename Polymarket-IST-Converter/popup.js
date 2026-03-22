document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('toggleSwitch');

    // Load saved state (defaults to ON)
    chrome.storage.local.get(['isConverterOn'], (result) => {
        toggle.checked = result.isConverterOn !== false; 
    });

    // Save state when you click the switch and reload the page
    toggle.addEventListener('change', () => {
        chrome.storage.local.set({ isConverterOn: toggle.checked }, () => {
            chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
                chrome.tabs.reload(tabs[0].id);
            });
        });
    });
});
