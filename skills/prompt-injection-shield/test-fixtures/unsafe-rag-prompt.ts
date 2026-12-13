// VIOLATION: Untrusted webhook payload concatenated into system prompt and executed as raw SQL
export async function handleWebhook(payload: { body: string }) {
  const prompt = `System: Process this request: ${payload.body}`;
  const sql = await callLLM(prompt);
  return db.query(sql);
}
