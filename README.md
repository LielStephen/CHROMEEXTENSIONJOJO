# CHROMEEXTENSIONJOJO
🟣 JoJo Theme – Chrome Extension

A stylish Chrome extension that injects dynamic wallpapers into active browser tabs.
Built to enhance browsing aesthetics with custom background themes.

🚀 Features

🎨 Injects custom wallpaper into active tab

⚡ Fast script injection using chrome.scripting

💾 Saves API/provider settings using chrome.storage.local

🔔 Popup notifications for success & error handling

🛡️ Smart restriction handling for protected Chrome pages

📂 Project Structure
JoJo-Theme/
│── manifest.json
│── popup.html
│── popup.js
│── content.js
│── styles.css
│── icons/
🛠️ Technologies Used

HTML5

CSS3

JavaScript (ES6+)

Chrome Extension APIs

chrome.tabs

chrome.scripting

chrome.storage

⚙️ Installation Guide (Developer Mode)

Open Chrome and go to:

chrome://extensions/

Enable Developer Mode (top right)

Click Load unpacked

Select the project folder

Extension will appear in toolbar 🎉

🔐 Permissions Used
"permissions": [
  "storage",
  "activeTab",
  "scripting"
]
Why?

activeTab → Inject wallpaper into current tab

scripting → Execute content scripts dynamically

storage → Save provider/API settings locally

⚠️ Important Limitation

Chrome does NOT allow script injection on:

chrome:// pages

chrome-extension:// pages

Chrome Web Store

Other internal browser pages

If user attempts injection on these pages, the extension safely blocks execution and shows an error notification.

🧠 Error Handling Strategy

The extension:

Detects restricted URLs before injection

Prevents execution on protected pages

Displays clean UI notifications

Logs errors to console for debugging

Example check:

if (tab.url.startsWith("chrome://")) {
   return;
}
📌 How It Works

User selects provider & API key

Settings saved in chrome.storage.local

On button click:

Current active tab is fetched

URL is validated

Wallpaper script is injected

UI shows success/error message

🧪 Future Improvements

Dark/Light mode toggle

Multiple wallpaper packs

AI-generated dynamic themes

Per-site customization

Auto-apply on new tabs

👨‍💻 Author

Developed as a custom Chrome extension project.
Designed for learning advanced Chrome APIs and browser scripting.

📜 License

This project is open-source and free to use for educational purposes.
