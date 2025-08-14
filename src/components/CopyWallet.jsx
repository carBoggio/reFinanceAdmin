import { useState } from 'react';

const CopyWallet = ({ wallet, provider }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(wallet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-warm-gray-500">{provider}:</span>
      <div className="flex items-center space-x-2 bg-earth-100 px-3 py-2 rounded-lg border border-earth-200">
        <span className="font-mono text-sm text-warm-gray-700 truncate max-w-48">
          {wallet}
        </span>
        <button
          onClick={copyToClipboard}
          className="text-refinance-blue hover:text-blue-600 transition-colors p-1"
          title="Copiar wallet"
        >
          {copied ? (
            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default CopyWallet; 