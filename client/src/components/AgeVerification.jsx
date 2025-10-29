import { useState } from 'react';

const AgeVerification = ({ onVerify }) => {
  const [country, setCountry] = useState('US');

  const handleVerify = (isVerified) => {
    if (isVerified) {
      onVerify(true);
    } else {
      alert('You must be of legal drinking age to access this website.');
      window.location.href = 'https://www.google.com';
    }
  };

  const minAge = country === 'US' ? 21 : 18;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-gold-500 rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gradient mb-2">BoozeBooker</h1>
          <p className="text-gold-500 text-sm">Premium Spirits & Fine Wines</p>
        </div>

        <div className="mb-6">
          <div className="w-20 h-20 mx-auto mb-4 bg-gold-500/10 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white text-center mb-2">Age Verification Required</h2>
          <p className="text-gray-400 text-center text-sm">
            You must be of legal drinking age to enter this website
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gold-500 mb-2">
            Select Your Country
          </label>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="input-luxury w-full"
          >
            <option value="US">United States (21+)</option>
            <option value="UK">United Kingdom (18+)</option>
            <option value="CA">Canada (18+/19+)</option>
            <option value="AU">Australia (18+)</option>
            <option value="FR">France (18+)</option>
            <option value="DE">Germany (18+)</option>
            <option value="IT">Italy (18+)</option>
            <option value="ES">Spain (18+)</option>
            <option value="OTHER">Other (18+)</option>
          </select>
        </div>

        <div className="mb-6 p-4 bg-gold-500/10 border border-gold-500/30 rounded-lg">
          <p className="text-center text-white font-semibold">
            Are you {minAge} years of age or older?
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleVerify(true)}
            className="btn-gold w-full"
          >
            Yes, I am {minAge}+
          </button>
          <button
            onClick={() => handleVerify(false)}
            className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300"
          >
            No, I'm not
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-6">
          By entering this site, you agree to our Terms of Service and Privacy Policy.
          Please drink responsibly.
        </p>
      </div>
    </div>
  );
};

export default AgeVerification;
