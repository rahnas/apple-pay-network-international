'use client';

import { useState } from 'react';

interface BuyButtonProps {
  onSuccess?: (paymentUrl: string) => void;
  onError?: (error: string) => void;
}

export default function BuyButton({ onSuccess, onError }: BuyButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handleBuy() {
    setLoading(true);
    try {
      const response = await fetch('/api/create-order', { method: 'POST' });
      const data = await response.json();

      if (!response.ok || !data.paymentUrl) {
        throw new Error(data.error ?? 'Failed to create order');
      }

      if (onSuccess) onSuccess(data.paymentUrl);
      window.location.href = data.paymentUrl;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong';
      if (onError) onError(message);
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleBuy}
      disabled={loading}
      aria-label="Buy with Apple Pay"
      className="apple-pay-btn group relative w-full overflow-hidden"
      style={{
        background: loading ? '#1a1a1a' : '#000000',
        border: 'none',
        borderRadius: '12px',
        padding: '0',
        cursor: loading ? 'not-allowed' : 'pointer',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease',
      }}
    >
      {loading ? (
        <span style={{ color: '#555', fontSize: '15px', fontFamily: 'system-ui', letterSpacing: '0.01em' }}>
          Preparing payment…
        </span>
      ) : (
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            color: '#ffffff',
          }}
        >
          {/* Apple Pay logo SVG — official mark */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 165.521 105.965"
            width="56"
            height="36"
            aria-hidden="true"
          >
            <path
              fill="#fff"
              d="M150.698 0H14.823C6.635 0 0 6.635 0 14.823v76.319c0 8.188 6.635 14.823 14.823 14.823h135.875c8.188 0 14.823-6.635 14.823-14.823V14.823C165.521 6.635 158.886 0 150.698 0z"
            />
            <path
              fill="#000"
              d="M150.698 2.133c6.997 0 12.69 5.693 12.69 12.69v76.319c0 6.997-5.693 12.69-12.69 12.69H14.823c-6.997 0-12.69-5.693-12.69-12.69V14.823c0-6.997 5.693-12.69 12.69-12.69h135.875"
            />
            <path
              fill="#fff"
              d="M43.508 35.448c1.595-2.013 2.681-4.768 2.384-7.563-2.304.099-5.149 1.546-6.8 3.558-1.49 1.716-2.8 4.569-2.452 7.26 2.56.198 5.174-1.289 6.868-3.255M45.87 39.018c-3.793-.225-7.025 2.153-8.83 2.153-1.828 0-4.596-2.041-7.606-1.986-3.919.056-7.544 2.278-9.549 5.81-4.087 7.062-1.071 17.536 2.9 23.279 1.938 2.848 4.258 5.98 7.296 5.867 2.9-.113 4.017-1.882 7.522-1.882 3.498 0 4.498 1.882 7.577 1.826 3.155-.056 5.163-2.848 7.101-5.696 2.208-3.253 3.112-6.404 3.168-6.573-.07-.028-6.07-2.34-6.127-9.275-.056-5.781 4.723-8.566 4.94-8.721-2.712-4.002-6.916-4.44-8.393-4.802M78.484 32.494c8.51 0 14.434 5.868 14.434 14.406 0 8.566-6.065 14.462-14.687 14.462h-9.443v14.98H61.97V32.494zm-9.696 23.107h7.826c5.924 0 9.286-3.19 9.286-8.673 0-5.484-3.362-8.645-9.258-8.645h-7.854zM94.474 64.308c0-5.54 4.245-8.94 11.768-9.37l8.679-.507v-2.44c0-3.529-2.384-5.568-6.376-5.568-3.78 0-6.136 1.828-6.7 4.64h-6.516c.394-6.024 5.515-10.47 13.47-10.47 7.91 0 12.93 4.192 12.93 10.8v22.549h-6.404v-5.4h-.15c-1.883 3.19-5.98 5.231-10.217 5.231-6.35 0-10.484-3.952-10.484-9.465zm20.447-2.834v-2.496l-7.771.48c-3.924.253-6.139 1.997-6.139 4.79 0 2.85 2.3 4.68 5.812 4.68 4.566 0 8.098-3.134 8.098-7.454zM129.045 81.794c-1.348 4.304-5.764 7.21-10.682 7.21-7.107 0-11.563-4.765-11.563-12.394h6.375c.056 3.81 2.497 6.263 6.46 6.263 3.416 0 5.907-2.072 6.659-5.456l1.826-7.745h-.197l-10.766-29.27h7.21l7.09 22.238h.253l7.07-22.238h7.04z"
            />
          </svg>
          <span style={{ fontSize: '17px', fontFamily: '-apple-system, BlinkMacSystemFont, system-ui', fontWeight: 500, letterSpacing: '0.02em' }}>
            Pay
          </span>
        </span>
      )}
    </button>
  );
}
