console.log("Focus Guard Extension Started");

const allowedSites = [
  "leetcode.com",
  "hackerrank.com",
  "codeforces.com",
  "geeksforgeeks.org",
  "stackoverflow.com",
  "github.com",
  "w3schools.com",
  "developer.mozilla.org",
  "localhost:5173" // VERY IMPORTANT (your app)
];

// Detect tab change
chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (!tab.url) return;

    const url = tab.url;

    // Allow chrome internal pages
    if (url.startsWith("chrome://")) return;

    // Check if allowed
    const isAllowed = allowedSites.some(site =>
      url.includes(site)
    );

    if (!isAllowed) {
      console.log("Blocked site:", url);

      chrome.tabs.update(activeInfo.tabId, {
        url: "http://localhost:5173/session"
      });
    }
  });
});