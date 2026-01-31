'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';

// Initialize Stripe with your publishable key
const stripePromise = loadStripe('pk_test_51Qn9lPRpIe9WSRbSkHPDpLmR5hK7L5ge0FkXEaDHYzl7TqyL66Bny1gJxvKYzuxwYcp2usIDXH5TrzuUitbbsoBf00niRNbqsl');

function PaymentForm() {
  const [error, setError] = useState<string | null>(null);
  const [paymentLoading, setPaymentLoading] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const email = searchParams.get('email') as string;
  const price = parseInt(searchParams.get('price') as string, 10); // Convert price to a number

  const stripe = useStripe();
  const elements = useElements();

  const handlePayment = async (event: React.FormEvent) => {
    event.preventDefault();
    setPaymentLoading(true);
    try {
      if (!stripe || !elements) {
        throw new Error('Stripe.js has not loaded yet.');
      }

      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin + '/dashboard',
        },
      });

      if (error) {
        setError(error.message ?? 'An unknown error occurred');
        return;
      }

      console.log('Payment successful');
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message ?? 'An unknown error occurred' : 'Something went wrong');
    } finally {
      setPaymentLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <div className="bg-black border border-white p-8 rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">Payment Information</h2>
        <form onSubmit={handlePayment}>
          <PaymentElement /> {/* Stripe UI implemented here */}
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <button
            type="submit"
            className="w-full py-2 mt-4 bg-white text-black font-semibold rounded-md hover:bg-transparent hover:text-white hover:border-white border-2 border-transparent transition disabled:opacity-50"
            disabled={paymentLoading}
          >
            {paymentLoading ? 'Processing payment...' : 'Pay $'+price}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Payment() {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const price = parseInt(searchParams.get('price') as string, 10); // Convert price to a number

  useEffect(() => {
    // Fetch clientSecret from the server when the page loads
    fetch('http://localhost:8000/api/create-payment-intent/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ price: price }),
    })
      .then((res) => res.json())
      .then((data) => setClientSecret(data.clientSecret))
      .catch((error) => console.error('Error creating payment intent:', error));
  }, [price]);

  return (
    clientSecret ? (
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <PaymentForm />
      </Elements>
    ) : (
      <p>Loading payment details...</p>
    )
  );
}