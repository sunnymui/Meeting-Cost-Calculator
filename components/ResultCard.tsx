import React from 'react';

interface ResultCardProps {
  cost: number;
  frequency: string;
  overrideTitle?: string;
  isPrimary?: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ cost, frequency, overrideTitle, isPrimary = true }) => {
  const formattedCost = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cost < 0 ? 0 : cost);

  const getTitle = () => {
    if (overrideTitle) return overrideTitle;
    if (frequency === 'onetime') return 'Total Meeting Cost';
    return 'Projected Annual Cost';
  };
  
  const getDescription = () => {
    if (overrideTitle) return 'This is the estimated cost for a single meeting.';
    if (frequency === 'onetime') return 'This is the estimated cost based on the parameters provided.';
    return `Estimated cost for a ${frequency} meeting, projected over one year.`;
  };

  const title = getTitle();
  const description = getDescription();

  const primaryStyles = 'bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-2xl shadow-indigo-500/20 transform hover:scale-105';
  const secondaryStyles = 'bg-slate-700/50 border border-slate-600';

  return (
    <div className={`w-full max-w-sm rounded-2xl p-6 text-center transition-all duration-300 ${isPrimary ? primaryStyles : secondaryStyles}`}>
      <h3 className={`font-semibold mb-2 ${isPrimary ? 'text-xl text-indigo-100' : 'text-lg text-slate-300'}`}>{title}</h3>
      <p className={`font-bold tracking-tight my-2 ${isPrimary ? 'text-5xl text-white' : 'text-4xl text-cyan-300'}`}>
        {formattedCost}
      </p>
      <p className={`text-sm ${isPrimary ? 'text-indigo-200' : 'text-slate-400'}`}>
        {description}
      </p>
    </div>
  );
};

export default ResultCard;