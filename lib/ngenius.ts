import axios from 'axios';

const IDENTITY_URL = process.env.NI_IDENTITY_URL!;
const API_GATEWAY_URL = process.env.NI_API_GATEWAY_URL!;
const API_KEY = process.env.NI_API_KEY!;
const OUTLET_REF = process.env.NI_OUTLET_REF!;

export interface NGeniusOrder {
  reference: string;
  paymentHref: string;
  rawResponse: object;
}

async function getAccessToken(): Promise<string> {
  const response = await axios.post(
    IDENTITY_URL,
    'grant_type=client_credentials',
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${API_KEY}`,
      },
    }
  );
  return response.data.access_token as string;
}

export async function createOrder(params: {
  amount: number;
  currency: string;
  redirectUrl: string;
  cancelUrl: string;
}): Promise<NGeniusOrder> {
  const accessToken = await getAccessToken();

  const response = await axios.post(
    `${API_GATEWAY_URL}/transactions/outlets/${OUTLET_REF}/orders`,
    {
      action: 'SALE',
      amount: {
        currencyCode: params.currency,
        value: params.amount,
      },
      merchantAttributes: {
        redirectUrl: params.redirectUrl,
        cancelUrl: params.cancelUrl,
        skipConfirmationPage: true,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/vnd.ni-payment.v2+json',
        Accept: 'application/vnd.ni-payment.v2+json',
      },
    }
  );

  const data = response.data;
  const paymentHref: string = data?._links?.payment?.href ?? '';
  const reference: string = data?.reference ?? '';

  return {
    reference,
    paymentHref,
    rawResponse: data,
  };
}

export async function getOrderStatus(orderReference: string): Promise<{
  status: string;
  rawResponse: object;
}> {
  const accessToken = await getAccessToken();

  const response = await axios.get(
    `${API_GATEWAY_URL}/transactions/outlets/${OUTLET_REF}/orders/${orderReference}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/vnd.ni-payment.v2+json',
        Accept: 'application/vnd.ni-payment.v2+json',
      },
    }
  );

  const data = response.data;
  const status: string = data?._embedded?.payment?.[0]?.state ?? data?.status ?? 'UNKNOWN';

  return {
    status,
    rawResponse: data,
  };
}
