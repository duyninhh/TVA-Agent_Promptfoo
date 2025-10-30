const fs = require("fs");
const path = require("path");

function updateSessionId(session_id) {
  // Luôn trỏ tới file .env trong root project
  const envPath = path.resolve(process.cwd(), ".env");

  let envContent = "";
  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, "utf-8");
  }

  const lines = envContent.split(/\r?\n/);
  let found = false;

  const newLines = lines.map((line) => {
    if (line.startsWith("SESSION_ID=")) {
      found = true;
      return `SESSION_ID=${session_id}`;
    }
    return line;
  });

  if (!found) {
    newLines.push(`SESSION_ID=${session_id}`);
  }

  fs.writeFileSync(envPath, newLines.join("\n"), "utf-8");
  console.log(`✅ SESSION_ID updated in ${envPath}`);
}

module.exports = { updateSessionId };
