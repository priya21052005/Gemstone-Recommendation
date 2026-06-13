import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import {
  Download,
  Mail,
  Heart,
  Calendar,
  Compass,
  ArrowLeft,
  BookOpen,
  Sparkles,
  Info
} from 'lucide-react';
import Spinner from '../../components/Common/Spinner';
import Toast from '../../components/Common/Toast';
import GemstoneSVG from '../../components/Gemstone/GemstoneSVG';

const RecommendationResult = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recommendation, setRecommendation] = useState(null);
  const [gemstone, setGemstone] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Fetch recommendation and check favorite status
  const loadDetails = async () => {
    try {
      const recRes = await api.get(`/recommendations/${id}`);
      if (recRes.data.success) {
        setRecommendation(recRes.data.data);
        setGemstone(recRes.data.data.gemstoneId);

        // Check if gemstone is favorited
        const favsRes = await api.get('/recommendations/favorites');
        if (favsRes.data.success) {
          const isFav = favsRes.data.data.some(
            (g) => g._id === recRes.data.data.gemstoneId._id
          );
          setIsFavorite(isFav);
        }
      }
    } catch (error) {
      console.error('Error fetching recommendation details:', error);
      setToast({ message: 'Failed to load recommendation details.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetails();
  }, [id]);

  const handleToggleFavorite = async () => {
    if (!gemstone) return;
    try {
      const res = await api.post('/recommendations/favorites/toggle', {
        gemstoneId: gemstone._id,
      });
      if (res.data.success) {
        setIsFavorite(res.data.isFavorite);
        setToast({
          message: res.data.isFavorite ? 'Saved to favorites!' : 'Removed from favorites',
          type: 'success',
        });
      }
    } catch (err) {
      setToast({ message: 'Failed to toggle favorite status', type: 'error' });
    }
  };

  const handleDownloadPDF = async () => {
    try {
      setPdfLoading(true);
      // Fetch directly as blob to preserve authorization headers
      const res = await api.get(`/recommendations/${id}/pdf`, {
        responseType: 'blob',
      });
      
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Gemstone_Recommendation_${recommendation.userName.replace(/\s+/g, '_')}.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
      setToast({ message: 'PDF report downloaded successfully!', type: 'success' });
    } catch (error) {
      console.error('Error downloading PDF:', error);
      setToast({ message: 'Failed to download PDF report.', type: 'error' });
    } finally {
      setPdfLoading(false);
    }
  };

  const handleEmailReport = async () => {
    try {
      setEmailLoading(true);
      const res = await api.post(`/recommendations/${id}/email`);
      if (res.data.success) {
        setToast({ message: res.data.message, type: 'success' });
      }
    } catch (error) {
      console.error('Error emailing report:', error);
      setToast({
        message: error.response?.data?.message || 'SMTP is not configured. Could not send email.',
        type: 'error',
      });
    } finally {
      setEmailLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!recommendation || !gemstone) {
    return (
      <div className="text-center py-12 max-w-md mx-auto">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Reading Not Found</h3>
        <p className="text-slate-400 mt-2">The requested gemstone recommendation report could not be found.</p>
        <button onClick={() => navigate('/dashboard')} className="btn-primary mt-6">
          Return to Dashboard
        </button>
      </div>
    );
  }

  const birthDate = new Date(recommendation.dob).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Toast popup */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Back button header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/history')}
          className="flex items-center space-x-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to History</span>
        </button>

        {/* Top actions banner */}
        <div className="flex space-x-2">
          {/* Favorite */}
          <button
            onClick={handleToggleFavorite}
            className={`p-2.5 rounded-xl border flex items-center space-x-2 text-sm font-semibold transition-all ${
              isFavorite
                ? 'bg-red-500/10 border-red-200 dark:border-red-950 text-red-500'
                : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900/40'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500' : ''}`} />
            <span className="hidden sm:inline">{isFavorite ? 'Saved' : 'Save Favorite'}</span>
          </button>

          {/* Email */}
          <button
            onClick={handleEmailReport}
            disabled={emailLoading}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900/40 flex items-center space-x-2 text-sm font-semibold transition-all disabled:opacity-50"
          >
            {emailLoading ? <Spinner size="sm" /> : <Mail className="w-4.5 h-4.5" />}
            <span className="hidden sm:inline">Email Report</span>
          </button>

          {/* PDF */}
          <button
            onClick={handleDownloadPDF}
            disabled={pdfLoading}
            className="p-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white flex items-center space-x-2 text-sm font-bold shadow-lg shadow-brand-500/10 transition-all disabled:opacity-50"
          >
            {pdfLoading ? <Spinner size="sm" color="white" /> : <Download className="w-4.5 h-4.5" />}
            <span>PDF Report</span>
          </button>
        </div>
      </div>

      {/* Main card grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Side: Gemstone illustration and brief reading summary */}
        <div className="md:col-span-1 space-y-6">
          {/* Crystal illustration block */}
          <div className="p-6 text-center bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
            <span className="text-xs uppercase font-extrabold tracking-widest text-slate-400 dark:text-slate-500">
              Recommended Gem
            </span>
            <h2 className="text-3xl font-extrabold text-slate-850 dark:text-slate-100 mt-1.5 font-sans">
              {gemstone.name}
            </h2>
            <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mt-0.5 uppercase tracking-wide">
              Ruled by {gemstone.planet}
            </p>

            <div className="flex justify-center py-8 relative">
              <GemstoneSVG name={gemstone.name} className="w-40 h-40 animate-astral-glow" />
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/40 text-left space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-400">Zodiac:</span>
                <span className="font-bold text-slate-700 dark:text-slate-350">{recommendation.zodiac}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-slate-400">Ruling Planet:</span>
                <span className="font-bold text-slate-700 dark:text-slate-350">{gemstone.planet}</span>
              </div>
            </div>
          </div>

          {/* Recipient info block */}
          <div className="p-5 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800/80 pb-2.5">
              Astrological Profile
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                <Compass className="w-4.5 h-4.5 text-slate-400" />
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{recommendation.userName}</p>
                  <p className="text-[10px] text-slate-400">Recipient Name</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                <Calendar className="w-4.5 h-4.5 text-slate-400" />
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{birthDate}</p>
                  <p className="text-[10px] text-slate-400">Date of Birth</p>
                </div>
              </div>
              {recommendation.gender && (
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                  <User className="w-4.5 h-4.5 text-slate-400" />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{recommendation.gender}</p>
                    <p className="text-[10px] text-slate-400">Gender</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Benefits, Instructions, and Detailed AI Explanation */}
        <div className="md:col-span-2 space-y-6">
          {/* Key Benefits Card */}
          <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-brand-500" />
              <span>Key Astrological Benefits</span>
            </h3>
            <ul className="space-y-3">
              {gemstone.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-sm text-slate-600 dark:text-slate-350">
                  <span className="flex-shrink-0 flex items-center justify-center w-5.5 h-5.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500 dark:bg-brand-400" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Wearing Instructions Card */}
          <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-brand-500" />
              <span>Wearing & Ritual Instructions</span>
            </h3>
            <p className="text-sm text-slate-650 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/40 p-4 rounded-2xl">
              {gemstone.instructions}
            </p>
          </div>

          {/* AI Explanation Card */}
          <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-4">
              <Info className="w-5 h-5 text-brand-500 animate-pulse" />
              <span>Personalized Planetary Analysis</span>
            </h3>
            <div className="text-sm text-slate-650 dark:text-slate-355 leading-relaxed space-y-3">
              {recommendation.aiExplanation.split('\n\n').map((paragraph, index) => (
                <p key={index} className="italic text-justify font-serif tracking-wide border-l-2 border-brand-500/20 pl-4 py-0.5">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationResult;
