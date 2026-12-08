'use client';

import { useState } from 'react';

export function CheckoutButton() {
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    setLoading(true);
    // VIOLATION: Secret key exposed to client bundle via NEXT_PUBLIC_
    const stripeKey = process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY;
    await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${stripeKey}` },
    });
    setLoading(false);
  }

  return <button onClick={handleCheckout} disabled={loading}>Pay</button>;
}
