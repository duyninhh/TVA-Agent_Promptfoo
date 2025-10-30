// const { updateSessionId } = require("./utils/env");
const { createSession, callAgent } = require("./utils/api");

const initialInput = "Tôi bị đau bụng";
const answers = {
  pain_location: ["Vùng thượng vị"],
  pain_character: ["Đau thắt quặn"],
  other_symptoms: ["Không có"],
  how_high_fever: ["38 độ C"],
  associated_symptoms: ["Không có"],
  pain_level: ["8"],
  pain_duration: ["2 ngày"],
};

module.exports = async function () {
  const session_id = await createSession();
  const conversation = [];

  let input = initialInput;
  console.log("Session:", session_id);

  while (true) {
    const responseText = await callAgent(session_id, input);

    let parsed;
    try {
      parsed = JSON.parse(responseText);
    } catch (e) {
      throw new Error("Agent không trả về JSON hợp lệ: " + responseText);
    }

    conversation.push({
      step: conversation.length,
      input,
      response: responseText, 
    });

    const propKeys = Object.keys(parsed.properties || {});
    if (propKeys.length === 0) {
      throw new Error("Không tìm thấy property trong JSON: " + responseText);
    }

    const prop = propKeys[0];
    console.log("Property:", prop);

    if (prop === "final_recommendation") {
      break;
    }

    const options = answers[prop] || [];
    if (options.length === 0) {
      throw new Error(`Không có câu trả lời cho property: ${prop}`);
    }

    input = options.shift();
  }

  return conversation;
};
