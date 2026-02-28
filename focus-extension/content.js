// Listen for session data from React
window.addEventListener("message", (event) => {
  if (event.source !== window) return;

  if (event.data.type === "FOCUS_SESSION_START") {
    chrome.runtime.sendMessage({
      type: "SET_FOCUS_SESSION",
      room: event.data.room,
      role: event.data.role
    });
  }

  if (event.data.type === "FOCUS_SESSION_END") {
    chrome.runtime.sendMessage({
      type: "CLEAR_FOCUS_SESSION"
    });
  }
});