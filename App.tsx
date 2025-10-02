import React, { useState, useEffect } from 'react';
import Input from './components/Input';
import ResultCard from './components/ResultCard';
import UsersIcon from './components/icons/UsersIcon';
import CurrencyDollarIcon from './components/icons/CurrencyDollarIcon';
import ClockIcon from './components/icons/ClockIcon';
import PlusCircleIcon from './components/icons/PlusCircleIcon';
import CalendarIcon from './components/icons/CalendarIcon';
import Tooltip from './components/Tooltip';
import HashtagIcon from './components/icons/HashtagIcon';

function App() {
  const [attendees, setAttendees] = useState<string>('10');
  const [wageType, setWageType] = useState<'hourly' | 'yearly'>('hourly');
  const [wageAmount, setWageAmount] = useState<string>('50');
  const [durationHours, setDurationHours] = useState<string>('1');
  const [durationMinutes, setDurationMinutes] = useState<string>('');
  const [directCosts, setDirectCosts] = useState<string>('0');
  const [frequency, setFrequency] = useState<string>('onetime');
  const [isMultiDay, setIsMultiDay] = useState<boolean>(false);
  const [numberOfDays, setNumberOfDays] = useState<string>('1');
  const [totalCost, setTotalCost] = useState<number>(0);
  const [singleMeetingCost, setSingleMeetingCost] = useState<number>(0);

  useEffect(() => {
    const numAttendees = parseFloat(attendees) || 0;
    const numWageAmount = parseFloat(wageAmount) || 0;
    const numDurationHours = parseFloat(durationHours) || 0;
    const numDurationMinutes = parseFloat(durationMinutes) || 0;
    const numDirectCosts = parseFloat(directCosts) || 0;
    const numDays = isMultiDay ? (parseFloat(numberOfDays) || 1) : 1;

    if (numAttendees < 0 || numWageAmount < 0 || numDurationHours < 0 || numDurationMinutes < 0 || numDirectCosts < 0 || numDays < 1) {
      setTotalCost(0);
      setSingleMeetingCost(0);
      return;
    }
    
    const hourlyWage = wageType === 'yearly' ? numWageAmount / 2080 : numWageAmount; // 40 hours/week * 52 weeks
    
    const totalDurationInHours = numDurationHours + (numDurationMinutes / 60);
    const costPerDay = (numAttendees * hourlyWage * totalDurationInHours) + numDirectCosts;
    const calculatedSingleMeetingCost = costPerDay * numDays;

    setSingleMeetingCost(calculatedSingleMeetingCost);

    const multipliers: { [key: string]: number } = {
      onetime: 1,
      weekly: 52,
      biweekly: 26,
      monthly: 12,
      quarterly: 4,
    };

    const calculatedCost = calculatedSingleMeetingCost * (multipliers[frequency] || 1);
    
    setTotalCost(calculatedCost);
  }, [attendees, wageType, wageAmount, durationHours, durationMinutes, directCosts, frequency, isMultiDay, numberOfDays]);

  const frequencyOptions = [
    { id: 'onetime', label: 'One-time' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'biweekly', label: 'Bi-weekly' },
    { id: 'monthly', label: 'Monthly' },
    { id: 'quarterly', label: 'Quarterly' },
  ];

  const handleWageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    setWageAmount(rawValue === '' ? '0' : rawValue);
  };

  const handleWageTypeChange = (newType: 'hourly' | 'yearly') => {
    if (newType === wageType) return;

    const currentWage = parseFloat(wageAmount) || 0;

    if (currentWage > 0) {
        let newWageAmount = 0;
        const hoursPerYear = 2080
        if (newType === 'yearly') {
            // converting from hourly to yearly
            newWageAmount = Math.round(currentWage * hoursPerYear);
        } else {
            // converting from yearly to hourly
            newWageAmount = Math.round(currentWage / hoursPerYear);
        }
        setWageAmount(String(newWageAmount));
    }
    
    setWageType(newType);
  };

  const handleMultiDayToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setIsMultiDay(checked);
    if (!checked) {
      setNumberOfDays('1');
    }
  };

  const formatWage = (value: string) => {
    if (!value || value === '0') return '$0';
    const numberValue = parseInt(value, 10);
    return `$${numberValue.toLocaleString('en-US')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            Meeting Cost Calculator
          </h1>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            How much are those <em>really</em> meetings costing you?
          </p>
          <p className="text-slate-400">
            Spending time in meetings instead of doing work costs $. Is it worth the price?
          </p>
        </header>
        
        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-6 text-cyan-300">Meeting Info</h2>
            <div className="space-y-6">
              <Input
                id="attendees"
                label="Number of Attendees"
                type="number"
                value={attendees}
                onChange={(e) => setAttendees(e.target.value)}
                placeholder="e.g., 10"
                icon={<UsersIcon />}
                tooltip="Enter the total number of people who will be in the meeting."
              />
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center space-x-2">
                    <label htmlFor="avgWage" className="block text-md font-medium text-slate-300">
                      Average Wage ($)
                    </label>
                    <Tooltip text="Enter the average wage/salary of the attendees. You can switch between hourly and yearly salary. This is a cost because time spent in meetings can't be spent on other work." />
                  </div>
                  <div role="radiogroup" className="flex items-center text-xs bg-slate-900/70 border border-slate-700 rounded-md p-0.5">
                    <button role="radio" aria-checked={wageType === 'hourly'} onClick={() => handleWageTypeChange('hourly')} className={`px-2 py-1 rounded ${wageType === 'hourly' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-700'} transition-colors`}>
                      Hourly
                    </button>
                    <button role="radio" aria-checked={wageType === 'yearly'} onClick={() => handleWageTypeChange('yearly')} className={`px-2 py-1 rounded ${wageType === 'yearly' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-700'} transition-colors`}>
                      Yearly
                    </button>
                  </div>
                </div>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <CurrencyDollarIcon />
                  </div>
                  <input
                    id="avgWage"
                    type="text"
                    value={formatWage(wageAmount)}
                    onChange={handleWageChange}
                    placeholder={wageType === 'hourly' ? 'e.g., $50' : 'e.g., $104,000'}
                    className="w-full bg-slate-900/70 border border-slate-700 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    id="isMultiDay"
                    type="checkbox"
                    checked={isMultiDay}
                    onChange={handleMultiDayToggle}
                    className="h-4 w-4 rounded border-slate-600 bg-slate-900/70 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                  <label htmlFor="isMultiDay" className="text-md font-medium text-slate-300">
                    Multi-day meeting
                  </label>
                  <Tooltip text="Select if this meeting repeats with the same duration across multiple consecutive days." />
                </div>
              </div>

              {isMultiDay && (
                <Input
                  id="numberOfDays"
                  label="Number of Days"
                  type="number"
                  value={numberOfDays}
                  onChange={(e) => setNumberOfDays(e.target.value)}
                  placeholder="e.g., 3"
                  icon={<HashtagIcon />}
                  tooltip="Enter the total number of consecutive days the meeting lasts."
                />
              )}

              <div>
                 <div className="flex items-center space-x-2 mb-2">
                    <label className="block text-md font-medium text-slate-300">Meeting Duration</label>
                    <Tooltip text="Enter the length of the meeting in hours and minutes." />
                 </div>
                <div className="flex items-end space-x-4">
                    <div className="flex-1">
                      <label htmlFor="duration-hours" className="block text-xs font-medium text-slate-400 mb-1">Hours</label>
                      <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <ClockIcon />
                        </div>
                        <input
                          id="duration-hours"
                          type="number"
                          value={durationHours}
                          onChange={(e) => setDurationHours(e.target.value)}
                          placeholder="e.g., 1"
                          className="w-full bg-slate-900/70 border border-slate-700 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                          min="0"
                        />
                      </div>
                    </div>
                    <span className="text-slate-400 pb-3 text-xl">:</span>
                    <div className="flex-1">
                       <label htmlFor="duration-minutes" className="block text-xs font-medium text-slate-400 mb-1">Minutes</label>
                      <div className="relative">
                        <input
                          id="duration-minutes"
                          type="number"
                          value={durationMinutes}
                          onChange={(e) => setDurationMinutes(e.target.value)}
                          placeholder="e.g., 30"
                          className="w-full bg-slate-900/70 border border-slate-700 rounded-lg py-3 px-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                          min="0" max="59"
                        />
                      </div>
                    </div>
                </div>
              </div>

              <Input
                id="directCosts"
                label="Direct Costs ($)"
                type="number"
                value={directCosts}
                onChange={(e) => setDirectCosts(e.target.value)}
                placeholder="e.g., Software, Catering"
                icon={<PlusCircleIcon />}
                tooltip="Include any extra direct costs for this meeting, such as catering, software licenses, rental fees, or equipment."
              />

              <div>
                <div className="flex items-center space-x-2 mb-2">
                    <label className="flex items-center text-md font-medium text-slate-300">
                      <CalendarIcon />
                      <span className="ml-2">Meeting Frequency</span>
                    </label>
                    <Tooltip text="Select how often this meeting occurs to project the costs over one year." />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2" role="radiogroup">
                  {frequencyOptions.map(option => (
                    <button
                      key={option.id}
                      role="radio"
                      aria-checked={frequency === option.id}
                      onClick={() => setFrequency(option.id)}
                      className={`text-sm text-center py-2 px-3 rounded-lg border transition-all duration-200 ${
                        frequency === option.id
                          ? 'bg-indigo-600 border-indigo-500 text-white font-semibold shadow-lg'
                          : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className={`flex flex-col items-center justify-start gap-6 h-full`}>
            {frequency === 'onetime' ? (
                <ResultCard cost={totalCost} frequency={frequency} />
            ) : (
              <>
                <ResultCard 
                    cost={totalCost} 
                    frequency={frequency} 
                    isPrimary={true}
                />
                <ResultCard 
                    cost={singleMeetingCost} 
                    frequency={frequency} 
                    overrideTitle="Cost Per Meeting"
                    isPrimary={false}
                />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;