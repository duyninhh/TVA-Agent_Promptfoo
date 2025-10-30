const { updateSessionId } = require("./utils/env");
const { createSession, callAgent } = require("./utils/api");

const answers = {
  headache_location: ["Vùng thái dương"],
  headache_character: ["Đau nhói"],
  accompanying_symptoms: ["Chóng mặt"],
  associated_symptoms: ["Buồn nôn"],
  pain_level: ["8"],
  pain_duration: ["2 ngày"],
  final_recommendation: ["Phòng Khám Nội 3", "Phòng Khám Nội 1"]
};

module.exports = async function () {
  const session_id = await createSession();
  const testCases = [];

  let input = "Tôi bị đau đầu";
  let step = 0;
  console.log("Session:", session_id);

  while (true) {
    const responseText = await callAgent(session_id, input);

    let parsed;
    try {
      parsed = JSON.parse(responseText);
    } catch (e) {
      throw new Error("Agent không trả về JSON hợp lệ: " + responseText);
    }

    const propKeys = Object.keys(parsed.properties || {});
    if (propKeys.length === 0) {
      throw new Error("Không tìm thấy property trong JSON: " + responseText);
    }
    const prop = propKeys[0];
    console.log("Property:", prop);

    if (prop === "final_recommendation") {
      testCases.push({
        description: `Step ${step}`,
        vars: { input },
        assert: [
          {
            type: "contains",
            value: 
              String(answers.final_recommendation)
          },
          {
            type: "latency",
            threshold: 5000, 
          },
        ],
      });
      break;
    }

    const questionTitle = parsed.properties[prop]?.title || prop;
    testCases.push({
      description: `Step ${step}`,
      vars: { input },
      assert: [
        { type: "rouge-n", threshold: 0.6, value: questionTitle }, 
        { type: "latency", threshold: 5000 },
      ],
    });

    const options = answers[prop] || [];
    if (options.length === 0) {
      throw new Error(`Không có câu trả lời cho property: ${prop}`);
    }

    input = options.shift();
    step++;
  }

  // const newSession_id = await createSession();
  // updateSessionId(newSession_id);

  return testCases;
};
