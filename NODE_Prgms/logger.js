// logger.js - save quick notes from the terminal
// Usage: node logger.js "Your note here"

const fs = require("fs");
const path = require("path");

const notesFile = path.join(__dirname, "notes.txt");

// Everything after "node logger.js" is the message
const message = process.argv.slice(2).join(" ").trim();

if (!message) {
  console.log('Usage: node logger.js "Your note here"');
  process.exit(1);
}

const timestamp = new Date().toLocaleString();
const entry = `[${timestamp}] ${message}\n`;

fs.appendFile(notesFile, entry, (err) => {
  if (err) {
    console.error("Could not save note:", err.message);
    process.exit(1);
  }
  console.log("Note saved to notes.txt");
});
