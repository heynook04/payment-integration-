import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="w-full bg-black text-white py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-8">
          
          {/* Navigation items */}
          <Link href="/pricing" className="hover:text-gray-300 transition-colors">
            Pricing
          </Link>
        </div>

        {/* Sign In button */}
        <Link 
          href="/signin" 
          className="hover:text-gray-300 transition-colors"
        >
          Sign In
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;