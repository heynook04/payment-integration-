'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

// Define the Plan type for better type safety
interface Plan {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
}

export default function PricingPlans() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly'); // Type the billing state
  const router = useRouter();

  const plans: Plan[] = [ // Type the plans array
    { name: 'Hobby', monthlyPrice: 12, yearlyPrice: 100 },
    { name: 'Freelancer', monthlyPrice: 24, yearlyPrice: 200 },
    { name: 'Startup', monthlyPrice: 32, yearlyPrice: 300 },
    { name: 'Enterprise', monthlyPrice: 48, yearlyPrice: 400 },
  ];

  const handleSubscribe = (plan: Plan) => { // Type the plan parameter
    const price = billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
    const planName = encodeURIComponent(plan.name); // URL encode the plan name

    // Construct the URL with encoded parameters
    const url = `/signin?plan=${planName}&price=${price}&billing=${billing}`;
    router.push(url);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-4">
      <h2 className="text-4xl font-extrabold text-white sm:text-center sm:text-6xl">Pricing Plans</h2>
      <p className="max-w-2xl mt-2 text-gray-400 mt-5 text-zinc-200 text-center sm:text-2xl">
        Start building for free, then add a site plan to go live. Account plans unlock additional features.
      </p>

      <div className="mt-6 flex space-x-2 bg-gray-800 p-1 rounded-lg">
        <button
          className={`px-4 py-2 rounded-md transition ${billing === 'monthly' ? 'bg-white text-black' : 'text-gray-400'}`}
          onClick={() => setBilling('monthly')}
        >
          Monthly billing
        </button>
        <button
          className={`px-4 py-2 rounded-md transition ${billing === 'yearly' ? 'bg-white text-black' : 'text-gray-400'}`}
          onClick={() => setBilling('yearly')}
        >
          Yearly billing
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={'p-6 rounded-lg bg-gray-900 text-center hover:border border-pink-500' }
          >
            <h3 className="text-xl font-semibold">{plan.name}</h3>
            <p className="text-gray-400 mt-2">All the basics for starting a new business</p>
            <p className="mt-4 text-3xl font-bold">
              ${billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
              <span className="text-lg">/{billing === 'monthly' ? 'month' : 'year'}</span>
            </p>
            <button
              className="mt-4 px-4 py-2 bg-white text-black rounded-md w-full border-2 border-transparent hover:bg-transparent hover:border-white hover:text-white transition"
              onClick={() => handleSubscribe(plan)}
            >
              Subscribe
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}