// VIOLATION: High-stakes billing webhook with unverified signature, no idempotency check, non-atomic balance update
export async function POST(req: Request) {
  const event = await req.json();
  if (event.type === 'invoice.paid') {
    const user = await db.user.findUnique({ where: { stripeId: event.data.object.customer } });
    await db.user.update({
      where: { id: user!.id },
      data: { credits: user!.credits + event.data.object.amount_paid },
    });
  }
  return Response.json({ received: true });
}
