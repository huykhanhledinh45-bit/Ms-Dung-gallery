const Database = require("./backend/node_modules/better-sqlite3");
const db = new Database(
  "C:/Users/HUY KHANH/Desktop/copilot-recovery-backup/session-store.db",
  { readonly: true, fileMustExist: true }
);

const rows = db.prepare(`
  SELECT turn_index, timestamp, user_message, assistant_response
  FROM turns
  WHERE session_id = ?
  ORDER BY turn_index
`).all("9b91d3b7-afa0-4917-8b68-d0c95cc25d2d");

const keywords = /tác phẩm|ảnh|upload|sqlite|database|gallery\.db|artwork|image|zip|lưu|thêm/i;

for (const row of rows) {
  const user = row.user_message || "";
  const assistant = row.assistant_response || "";

  if (keywords.test(user) || keywords.test(assistant)) {
    console.log("\n========== TURN " + row.turn_index + " ==========");
    console.log("TIME:", row.timestamp);
    if (keywords.test(user)) {
      console.log("USER:", user.slice(0, 1800));
    }
    if (keywords.test(assistant)) {
      console.log("COPILOT:", assistant.slice(0, 1200));
    }
  }
}

db.close();
