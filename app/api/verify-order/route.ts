import { NextRequest, NextResponse } from 'next/server';
import { getOrderStatus } from '@/lib/ngenius';
import { updateOrderStatus, getOrderByRef } from '@/lib/db';

const CAPTURED_STATES = new Set(['CAPTURED', 'PURCHASED', 'AUTHORISED', 'AWAIT_3DS', 'VERIFIED']);
const FAILED_STATES = new Set(['FAILED', 'REVERSED', 'CANCELLED', 'DECLINED', 'VOIDED']);

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const ref = searchParams.get('ref');

  if (!ref) {
    return NextResponse.json({ error: 'Missing order reference' }, { status: 400 });
  }

  try {
    const existingOrder = getOrderByRef(ref);
    if (!existingOrder) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const { status, rawResponse } = await getOrderStatus(ref);

    const normalizedStatus = CAPTURED_STATES.has(status)
      ? 'CAPTURED'
      : FAILED_STATES.has(status)
      ? 'FAILED'
      : status;

    updateOrderStatus({
      order_reference: ref,
      status: normalizedStatus,
      raw_response: JSON.stringify(rawResponse),
    });

    return NextResponse.json({
      status: normalizedStatus,
      orderReference: ref,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[verify-order]', err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
