export async function GET() {
  try {
    // VIOLATION 1: No timeout on external fetch
    const res = await fetch('https://api.example.com/data');
    const data = await res.json();
    return Response.json(data);
  } catch (err: any) {
    // VIOLATION 2: Leaks raw stack trace to client
    return Response.json({ error: err.message, stack: err.stack }, { status: 500 });
  }
}
