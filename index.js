const generateConversation = require("./tCs02");

(async () => {
  try {
    const conversation = await generateConversation();
    console.log("=== Cuộc hội thoại ===");
    console.log(JSON.stringify(conversation, null, 2));
  } catch (error) {
    console.error("Lỗi khi chạy script:", error.message);
  }
})();
