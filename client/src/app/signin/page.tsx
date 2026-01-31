'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';

interface SignUpResponse {
  message?: string;
  token?: string;
}

function SignUpForm() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') as string | null;
  const price = parseInt(searchParams.get('price') as string, 10); // Convert price to a number
  const billing = searchParams.get('billing') as string | null;

  const handleSignUp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8000/api/signup/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data: SignUpResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to sign up');
      }

      console.log('Sign-up successful:', data);
      router.push(`/payment?email=${email}&price=${price}`); // Navigate to payment page
    } catch (err) {
      setError(err instanceof Error ? err.message ?? 'An unknown error occurred' : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <div className="bg-black border border-white p-8 rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">Sign Up</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <form onSubmit={handleSignUp} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-600"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-600"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-white text-black font-semibold rounded-md hover:bg-transparent hover:text-white hover:border-white border-2 border-transparent transition disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Signing up...' : 'Sign up'}
          </button>
        </form>

        <a href="/login" className="text-white hover:underline">
          Already have an account?</a> <br />
        <a href="/signin" className="text-white font-thin hover:underline">
          Sign in with email and password
        </a> <br />
        <a href="/magic-link" className="text-white font-weight:50 hover:underline">
          Sign in via magic link
        </a>
      </div>
    </div>
  );
}

export default SignUpForm;