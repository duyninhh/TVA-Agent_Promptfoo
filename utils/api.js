const fetch = require("node-fetch");

const BASE_URL = "https://assistant.innovation.com.vn/api/v1/agents/45935ca0ab3211f0b9fa4ee93d5248a8";
const AUTH_HEADER = {
  Authorization: "Bearer tva-A2NGJmOWRjYWQ2YTExZjA5MTY5NGVlOT",
  "Content-Type": "application/json",
};

async function createSession() {
  const res = await fetch(`${BASE_URL}/sessions?user_id=e4b269c6aafa11f0a6d14ee93d5248a8`, {
    method: "POST",
    headers: AUTH_HEADER,
    body: "{}",
  });
  const data = await res.json();
  return data.data.id;
}

async function callAgent(session_id, question) {
  const res = await fetch(`${BASE_URL}/completions`, {
    method: "POST",
    headers: AUTH_HEADER,
    body: JSON.stringify({ session_id, question, stream: false }),
  });
  const data = await res.json();
  let content = data?.data?.data?.outputs?.content || data?.data?.data?.content;
  if (!content) {
    throw new Error("Không tìm thấy content trong response: " + JSON.stringify(data));
  }
  return content.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
}

module.exports = { createSession, callAgent };
