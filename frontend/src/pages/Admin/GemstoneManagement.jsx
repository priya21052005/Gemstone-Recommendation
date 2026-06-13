import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Gem, Plus, Edit2, Trash2, Search, X, Filter } from 'lucide-react';
import Spinner from '../../components/Common/Spinner';
import Toast from '../../components/Common/Toast';
import GemstoneSVG from '../../components/Gemstone/GemstoneSVG';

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

const GemstoneManagement = () => {
  const [gemstones, setGemstones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterZodiac, setFilterZodiac] = useState('');
  const [toast, setToast] = useState(null);

  // Form Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [currentGemstone, setCurrentGemstone] = useState(null); // null for create, object for edit
  const [formName, setFormName] = useState('');
  const [formZodiac, setFormZodiac] = useState('');
  const [formPlanet, setFormPlanet] = useState('');
  const [formBenefits, setFormBenefits] = useState(''); // text representing comma-separated benefits
  const [formInstructions, setFormInstructions] = useState('');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formLoading, setFormLoading] = useState(false);

  // Delete Confirm Modal States
  const [deleteId, setDeleteId] = useState(null);

  const fetchGemstones = async () => {
    try {
      const res = await api.get('/gemstones');
      if (res.data.success) {
        setGemstones(res.data.data);
      }
    } catch (error) {
      setToast({ message: 'Failed to load gemstone inventory.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGemstones();
  }, []);

  const openCreateModal = () => {
    setCurrentGemstone(null);
    setFormName('');
    setFormZodiac('');
    setFormPlanet('');
    setFormBenefits('');
    setFormInstructions('');
    setFormImageUrl('ruby'); // default illustration ID
    setModalOpen(true);
  };

  const openEditModal = (gemstone) => {
    setCurrentGemstone(gemstone);
    setFormName(gemstone.name);
    setFormZodiac(gemstone.zodiac);
    setFormPlanet(gemstone.planet);
    setFormBenefits(gemstone.benefits.join(', '));
    setFormInstructions(gemstone.instructions);
    setFormImageUrl(gemstone.imageUrl);
    setModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formName || !formZodiac || !formPlanet || !formBenefits || !formInstructions || !formImageUrl) {
      return setToast({ message: 'Please fill in all fields', type: 'error' });
    }

    setFormLoading(true);
    const parsedBenefits = formBenefits.split(',').map((b) => b.trim()).filter((b) => b !== '');
    const payload = {
      name: formName,
      zodiac: formZodiac,
      planet: formPlanet,
      benefits: parsedBenefits,
      instructions: formInstructions,
      imageUrl: formImageUrl,
    };

    try {
      if (currentGemstone) {
        // Edit Mode
        const res = await api.put(`/gemstones/${currentGemstone._id}`, payload);
        if (res.data.success) {
          setGemstones(gemstones.map((g) => (g._id === currentGemstone._id ? res.data.data : g)));
          setToast({ message: 'Gemstone updated successfully!', type: 'success' });
          setModalOpen(false);
        }
      } else {
        // Create Mode
        const res = await api.post('/gemstones', payload);
        if (res.data.success) {
          setGemstones([...gemstones, res.data.data]);
          setToast({ message: 'Gemstone added successfully!', type: 'success' });
          setModalOpen(false);
        }
      }
    } catch (error) {
      setToast({ message: error.response?.data?.message || 'Failed to save gemstone.', type: 'error' });
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    try {
      const res = await api.delete(`/gemstones/${deleteId}`);
      if (res.data.success) {
        setGemstones(gemstones.filter((g) => g._id !== deleteId));
        setToast({ message: 'Gemstone deleted successfully!', type: 'success' });
      }
    } catch (error) {
      setToast({ message: 'Failed to delete gemstone.', type: 'error' });
    } finally {
      setDeleteId(null);
    }
  };

  // Filter gemstone records based on search keywords or Zodiac filters
  const filteredGemstones = gemstones.filter((gem) => {
    const matchesSearch =
      gem.name.toLowerCase().includes(search.toLowerCase()) ||
      gem.planet.toLowerCase().includes(search.toLowerCase()) ||
      gem.instructions.toLowerCase().includes(search.toLowerCase());
    
    const matchesZodiac = filterZodiac === '' || gem.zodiac.toLowerCase().includes(filterZodiac.toLowerCase());

    return matchesSearch && matchesZodiac;
  });

  return (
    <div className="space-y-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Control Actions Header */}
      <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Section details */}
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-2xl">
              <Gem className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                Gemstone Inventory
              </h2>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Create, inspect, modify, and delete gemstone profiles in the database.
              </p>
            </div>
          </div>

          {/* Create action */}
          <div>
            <button
              onClick={openCreateModal}
              className="flex items-center space-x-2 bg-brand-600 hover:bg-brand-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-[0.98]"
            >
              <Plus className="w-5 h-5" />
              <span>Add Gemstone</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/60">
          {/* Search bar */}
          <div className="sm:col-span-2 relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Search className="w-4.5 h-4.5" />
            </div>
            <input
              type="text"
              placeholder="Search gemstone name, planet, or wearing instructions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-10 text-sm"
            />
          </div>

          {/* Zodiac filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Filter className="w-4.5 h-4.5" />
            </div>
            <select
              value={filterZodiac}
              onChange={(e) => setFilterZodiac(e.target.value)}
              className="input-field pl-10 text-sm appearance-none"
            >
              <option value="">Filter by Zodiac</option>
              {zodiacSigns.map((z) => (
                <option key={z} value={z}>
                  {z}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Catalog Table */}
      <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
        {loading ? (
          <div className="py-12"><Spinner size="lg" /></div>
        ) : filteredGemstones.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm">
            No gemstone profiles match the current filter search keywords.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800/80">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-905/40 border-b border-slate-100 dark:border-slate-800/60 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Gemstone Info</th>
                  <th className="px-6 py-4">Zodiac Sign</th>
                  <th className="px-6 py-4">Ruling Planet</th>
                  <th className="px-6 py-4">Benefits Preview</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm text-slate-600 dark:text-slate-300">
                {filteredGemstones.map((gem) => (
                  <tr key={gem._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors">
                    {/* Gem info details */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <GemstoneSVG name={gem.name} className="w-10 h-10" />
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-200">{gem.name}</p>
                          <p className="text-[10px] text-slate-400">ID: {gem._id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>

                    {/* Zodiac suitability */}
                    <td className="px-6 py-4 font-semibold text-brand-600 dark:text-brand-400">
                      {gem.zodiac}
                    </td>

                    {/* Planet */}
                    <td className="px-6 py-4 font-medium">
                      {gem.planet}
                    </td>

                    {/* Benefits previews */}
                    <td className="px-6 py-4 max-w-xs">
                      <p className="truncate text-xs text-slate-500" title={gem.benefits.join(', ')}>
                        {gem.benefits.join(', ')}
                      </p>
                    </td>

                    {/* Controls */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center space-x-2.5">
                        <button
                          onClick={() => openEditModal(gem)}
                          className="p-1.5 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-50 dark:hover:bg-slate-900/40 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteId(gem._id)}
                          className="p-1.5 border border-red-200 dark:border-red-950/40 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* CRUD Add/Edit Modal */}
      {modalOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs" onClick={() => setModalOpen(false)} />
          <div className="fixed inset-x-4 top-[5%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-xl z-50 bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl shadow-2xl p-6 overflow-y-auto max-h-[90vh] animate-fadeIn">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-805 pb-3">
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-105">
                {currentGemstone ? 'Modify Gemstone Profile' : 'Add New Gemstone'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-650">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Gemstone Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Gemstone Name</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Ruby, Emerald"
                    className="input-field text-sm"
                  />
                </div>

                {/* Ruling Planet */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Ruling Planet</label>
                  <input
                    type="text"
                    required
                    value={formPlanet}
                    onChange={(e) => setFormPlanet(e.target.value)}
                    placeholder="e.g. Sun, Mars, Mercury"
                    className="input-field text-sm"
                  />
                </div>

                {/* Suitable Zodiac */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Suitable Zodiac</label>
                  <select
                    required
                    value={formZodiac}
                    onChange={(e) => setFormZodiac(e.target.value)}
                    className="input-field text-sm"
                  >
                    <option value="">Select Zodiac Sign</option>
                    {zodiacSigns.map((z) => (
                      <option key={z} value={z}>
                        {z}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Vector SVG Image type */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Vector Rendering Style</label>
                  <select
                    required
                    value={formImageUrl}
                    onChange={(e) => setFormImageUrl(e.target.value)}
                    className="input-field text-sm"
                  >
                    <option value="ruby">Ruby Glow (Red)</option>
                    <option value="emerald">Emerald Facet (Green)</option>
                    <option value="pearl">Pearl Sphere (White/Gray)</option>
                    <option value="moonstone">Moonstone Opal (Blue-Gray)</option>
                    <option value="diamond">Diamond Cut (Cyan-White)</option>
                    <option value="red_coral">Red Coral Cabochon (Orange-Red)</option>
                    <option value="yellow_sapphire">Yellow Sapphire Glow (Amber-Gold)</option>
                    <option value="blue_sapphire">Blue Sapphire Deep (Royal Blue)</option>
                    <option value="amethyst">Amethyst Crystal (Purple)</option>
                  </select>
                </div>
              </div>

              {/* Benefits list */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Astrological Benefits (comma-separated list)
                </label>
                <textarea
                  required
                  rows="2"
                  value={formBenefits}
                  onChange={(e) => setFormBenefits(e.target.value)}
                  placeholder="e.g. Boosts willpower, Enhances memory focus, Calms nervous systems"
                  className="input-field text-sm"
                />
              </div>

              {/* Wearing instructions */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Wearing & Ritual Instructions
                </label>
                <textarea
                  required
                  rows="3"
                  value={formInstructions}
                  onChange={(e) => setFormInstructions(e.target.value)}
                  placeholder="e.g. Wear on the ring finger of your right hand on a Sunday morning..."
                  className="input-field text-sm"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex justify-end space-x-3">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary text-sm">
                  Cancel
                </button>
                <button type="submit" disabled={formLoading} className="btn-primary text-sm flex items-center justify-center">
                  {formLoading ? <Spinner size="sm" color="white" /> : 'Save Gemstone'}
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* Delete Safeguard Confirmation Modal */}
      {deleteId && (
        <>
          <div className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs" onClick={() => setDeleteId(null)} />
          <div className="fixed inset-x-4 top-[30%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-md z-50 bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl shadow-2xl p-6 animate-fadeIn">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
              Confirm Delete
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Are you absolutely sure you want to delete this gemstone profile? This will break recommendations mapping to it and cannot be undone.
            </p>
            <div className="mt-5 flex justify-end space-x-3">
              <button onClick={() => setDeleteId(null)} className="btn-secondary text-xs py-2 px-4 rounded-xl">
                Cancel
              </button>
              <button onClick={handleDeleteConfirm} className="bg-red-600 hover:bg-red-750 text-white font-bold text-xs py-2 px-4 rounded-xl transition-all">
                Delete Gemstone
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default GemstoneManagement;
