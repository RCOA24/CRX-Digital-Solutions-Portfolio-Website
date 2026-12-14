(() => {
  // A read-only tool; registering it does not submit the contact form.
  const context = document.modelContext;
  if (!context || typeof context.registerTool !== "function") return;
  try {
    const registration = context.registerTool({
      name: "get_crx_services",
      description: "List CRX Digital Solutions services and contact options.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: async () => ({
        content: [{ type: "text", text: "CRX Digital Solutions offers web design and development, software development, and digital marketing. Services: https://crxsolution.com/services/ . Contact: https://crxsolution.com/contact/ or info@crxsolution.com." }],
      }),
    });
    Promise.resolve(registration).catch(() => {});
  } catch {
    // WebMCP is optional and unavailable in most browsers.
  }
})();
