// VIOLATION: No timeout on external LLM/HTTP call
export async function callExternalApi(payload: unknown) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return res.json();
}
