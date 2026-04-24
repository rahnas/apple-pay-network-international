import { NextResponse } from 'next/server';
import { createOrder } from '@/lib/ngenius';
import { insertOrder } from '@/lib/db';

const PRODUCT_AMOUNT = 9900; // $99.00 in minor units (cents)
const PRODUCT_CURRENCY = 'USD';

export async function POST(): Promise<NextResponse> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

    const order = await createOrder({
      amount: PRODUCT_AMOUNT,
      currency: PRODUCT_CURRENCY,
      redirectUrl: `${baseUrl}/success`,
      cancelUrl: `${baseUrl}/cancelled`,
    });

    if (!order.paymentHref) {
      return NextResponse.json(
        { error: 'Payment URL not returned from gateway' },
        { status: 502 }
      );
    }

    insertOrder({
      order_reference: order.reference,
      amount: PRODUCT_AMOUNT,
      currency: PRODUCT_CURRENCY,
      raw_response: JSON.stringify(order.rawResponse),
    });

    return NextResponse.json({ paymentUrl: order.paymentHref });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[create-order]', err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
