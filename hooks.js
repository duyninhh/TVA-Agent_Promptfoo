const { createSession } = require("./utils/api");

async function extensionHook(hookName, context) {
  // if (hookName === 'beforeEach') {
  //   const newSessionId = await createSession();
  //   return {
  //     test: {
  //       ...context.test,
  //       vars: { 
  //         ...context.test.vars, 
  //         sessionId: newSessionId, 
  //       },
  //     },
  //   };
  // }
  
  if (hookName === 'beforeAll') {
    const newSessionId = await createSession();
    console.log(`New Session: ${newSessionId}`);
    
    // Trước mỗi suite gán SessionId mới vào từng Test Case
    // context.suite.tests = context.suite.tests.map((test) => ({
    //   ...test,
    //   vars: {
    //     ...test.vars,
    //     sessionId: newSessionId,
    //   },
    // }));

    // Gán SessionId mới trước mỗi suite
    context.suite.providers = context.suite.providers.map((provider) => {
      if (provider.config?.body) {
        try {
          const body = JSON.parse(provider.config.body);
          body.session_id = newSessionId; // ghi đè hoặc thêm mới
          provider.config.body = JSON.stringify(body, null, 2);
        } catch (e) {
          console.error("⚠️ Cannot parse provider body:", e);
        }
      }
      return provider;
    });

    return context;
  }
}

module.exports = {
  extensionHook,
};
