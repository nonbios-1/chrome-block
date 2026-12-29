const SCRIPT_ID = "daily-limit-content";

async function refreshRegistration() {
  // Remove existing registration
  try {
    await chrome.scripting.unregisterContentScripts({ ids: [SCRIPT_ID] });
  } catch (e) {
    // Ignore if not registered yet
  }

  const { sites = {} } = await chrome.storage.local.get("sites");
  const domains = Object.keys(sites);
  if (domains.length === 0) return;

  const matches = domains.map((d) => `*://*.${d}/*`);

  await chrome.scripting.registerContentScripts([
    {
      id: SCRIPT_ID,
      matches,
      js: ["content.js"],
      runAt: "document_start",
    },
  ]);
}

// Refresh on install/update
chrome.runtime.onInstalled.addListener(refreshRegistration);

// Refresh on browser startup
chrome.runtime.onStartup.addListener(refreshRegistration);

// Refresh when popup signals a change
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "sites-changed") refreshRegistration();
});
