import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Compass, Sparkles, User, Calendar, AlertCircle } from 'lucide-react';
import Spinner from '../../components/Common/Spinner';

const zodiacSigns = [
  'Aries',
  'Taurus',
  'Gemini',
  'Cancer',
  'Leo',
  'Virgo',
  'Libra',
  'Scorpio',
  'Sagittarius',
  'Capricorn',
  'Aquarius',
  'Pisces',
];

const RecommendationForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [userName, setUserName] = useState(user?.name || '');
  const [dob, setDob] = useState('');
  const [zodiac, setZodiac] = useState('');
  const [gender, setGender] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Automatically calculate zodiac when date of birth changes
  useEffect(() => {
    if (dob) {
      const date = new Date(dob);
      const day = date.getDate();
      const month = date.getMonth() + 1; // 1-indexed

      let calculatedZodiac = '';

      if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) calculatedZodiac = 'Aries';
      else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) calculatedZodiac = 'Taurus';
      else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) calculatedZodiac = 'Gemini';
      else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) calculatedZodiac = 'Cancer';
      else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) calculatedZodiac = 'Leo';
      else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) calculatedZodiac = 'Virgo';
      else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) calculatedZodiac = 'Libra';
      else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) calculatedZodiac = 'Scorpio';
      else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) calculatedZodiac = 'Sagittarius';
      else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) calculatedZodiac = 'Capricorn';
      else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) calculatedZodiac = 'Aquarius';
      else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) calculatedZodiac = 'Pisces';

      if (calculatedZodiac) {
        setZodiac(calculatedZodiac);
      }
    }
  }, [dob]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!userName || !dob || !zodiac) {
      return setError('Name, Date of Birth, and Zodiac Sign are required');
    }

    setLoading(true);

    try {
      const res = await api.post('/recommendations', {
        userName,
        dob,
        zodiac,
        gender,
      });

      if (res.data.success) {
        const recommendationId = res.data.data.recommendation._id;
        // Navigate to the recommendation details result page
        navigate(`/recommendation/${recommendationId}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate recommendation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-4">
      {/* Astro Form Box */}
      <div className="p-6 lg:p-8 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 mb-3 shadow-sm">
            <Compass className="w-8 h-8 animate-spin-slow" style={{ animationDuration: '30s' }} />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 font-sans">
            Astrological Reading Intake
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Provide your birth statistics to identify your personal gem
          </p>
        </div>

        {error && (
          <div className="flex items-center space-x-2.5 p-4 mb-6 rounded-2xl bg-red-500/10 text-red-600 dark:bg-red-950/20 dark:text-red-400 border border-red-500/10 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Recipient Name */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Name of Recipient
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <User className="w-4.5 h-4.5" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Date of Birth
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Calendar className="w-4.5 h-4.5" />
                </div>
                <input
                  type="date"
                  required
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Zodiac Dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Zodiac Sign
              </label>
              <select
                required
                value={zodiac}
                onChange={(e) => setZodiac(e.target.value)}
                className="input-field"
              >
                <option value="">Select Zodiac Sign</option>
                {zodiacSigns.map((sign) => (
                  <option key={sign} value={sign}>
                    {sign}
                  </option>
                ))}
              </select>
              <span className="block text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-medium italic">
                (Determined automatically if Date of Birth is filled)
              </span>
            </div>

            {/* Gender Selection */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Gender (Optional)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['Male', 'Female', 'Other', 'Prefer not to say'].map((option) => (
                  <label
                    key={option}
                    className={`flex items-center justify-center p-3 rounded-xl border cursor-pointer text-sm font-semibold transition-all select-none ${
                      gender === option
                        ? 'bg-brand-500/10 border-brand-500 text-brand-600 dark:text-brand-400'
                        : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/40'
                    }`}
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={option}
                      checked={gender === option}
                      onChange={() => setGender(option)}
                      className="sr-only"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center space-x-2 bg-brand-600 hover:bg-brand-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-brand-500/10 transition-all active:scale-[0.98] disabled:opacity-75 disabled:pointer-events-none"
            >
              {loading ? (
                <Spinner size="sm" color="white" />
              ) : (
                <>
                  <Sparkles className="w-5 h-5 animate-pulse" />
                  <span>Reveal My Gemstone</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecommendationForm;
