let isEnabled = true;

// Smart function to calculate ET to IST offset dynamically
function getOffsetMinutes() {
    // Check what timezone New York is currently observing
    const nyTimeString = new Date().toLocaleString('en-US', { timeZone: 'America/New_York', timeZoneName: 'short' });
    
    if (nyTimeString.includes('EDT')) {
        return 9 * 60 + 30; // +9.5 hours for Eastern Daylight Time
    } else {
        return 10 * 60 + 30; // +10.5 hours for Eastern Standard Time
    }
}

function convertETtoIST(timeStr) {
    let [fullMatch, time, modifier] = timeStr.match(/(\d+:\d+)([AP]M)/);
    let [hours, minutes] = time.split(':').map(Number);
    
    if (hours === 12) hours = 0;
    if (modifier === 'PM') hours += 12;
    
    let totalMinutes = hours * 60 + minutes + getOffsetMinutes();
    
    let newHours = Math.floor(totalMinutes / 60) % 24;
    let newMinutes = totalMinutes % 60;
    
    let newModifier = newHours >= 12 ? 'PM' : 'AM';
    newHours = newHours % 12 || 12; 
    
    let formattedMinutes = newMinutes.toString().padStart(2, '0');
    
    return `${newHours}:${formattedMinutes}${newModifier}`;
}

function replaceTimesInNode(node) {
    if (!isEnabled) return; // Do nothing if toggle is off

    if (node.nodeType === Node.TEXT_NODE) {
        const timeRegex = /(\d{1,2}:\d{2}[AP]M)-(\d{1,2}:\d{2}[AP]M)\s+ET/g;
        if (timeRegex.test(node.nodeValue)) {
            node.nodeValue = node.nodeValue.replace(timeRegex, (match, start, end) => {
                return `${convertETtoIST(start)}-${convertETtoIST(end)} IST`;
            });
        }
    } else {
        node.childNodes.forEach(replaceTimesInNode);
    }
}

// Initialize and listen to storage settings
chrome.storage.local.get(['isConverterOn'], (result) => {
    isEnabled = result.isConverterOn !== false; 
    
    if (isEnabled) {
        replaceTimesInNode(document.body);

        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        replaceTimesInNode(node);
                    }
                });
            });
        });

        observer.observe(document.body, { childList: true, subtree: true });
    }
});
