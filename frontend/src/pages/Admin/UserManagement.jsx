import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Users, Trash2, Search, X, CheckCircle, Shield } from 'lucide-react';
import Spinner from '../../components/Common/Spinner';
import Toast from '../../components/Common/Toast';

const UserManagement = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState(null);

  // Deletion confirm state
  const [deleteUserId, setDeleteUserId] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      if (res.data.success) {
        setUsers(res.data.data);
      }
    } catch (error) {
      setToast({ message: 'Failed to retrieve user directory.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteUser = async () => {
    if (!deleteUserId) return;
    try {
      const res = await api.delete(`/admin/users/${deleteUserId}`);
      if (res.data.success) {
        setUsers(users.filter((u) => u._id !== deleteUserId));
        setToast({ message: 'User account successfully deleted.', type: 'success' });
      }
    } catch (error) {
      setToast({
        message: error.response?.data?.message || 'Failed to delete user account.',
        type: 'error',
      });
    } finally {
      setDeleteUserId(null);
    }
  };

  // Filter users by search input (matching name or email)
  const filteredUsers = users.filter((u) => {
    return (
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Admin header */}
      <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-teal-500/10 text-teal-650 dark:text-teal-400 rounded-2xl">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                User Accounts Directory
              </h2>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Inspect and manage all registered clients and administrators.
              </p>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative max-w-sm w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Search className="w-4.5 h-4.5" />
            </div>
            <input
              type="text"
              placeholder="Search by username or email address..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-10 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Directory Table */}
      <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
        {loading ? (
          <div className="py-12"><Spinner size="lg" /></div>
        ) : filteredUsers.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm">
            No registered users match the search keyword.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800/80">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-905/40 border-b border-slate-100 dark:border-slate-800/60 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">User Details</th>
                  <th className="px-6 py-4">Email Address</th>
                  <th className="px-6 py-4">Account Role</th>
                  <th className="px-6 py-4">Created Date</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm text-slate-605 dark:text-slate-300">
                {filteredUsers.map((u) => {
                  const isSelf = u._id === currentUser?._id;
                  const isAdmin = u.role === 'admin';

                  return (
                    <tr key={u._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors">
                      {/* Name */}
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                          <span>{u.name}</span>
                          {isSelf && (
                            <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 bg-brand-500/10 text-brand-600 rounded-md border border-brand-500/10">
                              You
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-6 py-4 font-mono text-xs">
                        {u.email}
                      </td>

                      {/* Role */}
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center space-x-1 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                          isAdmin
                            ? 'bg-purple-500/10 border-purple-500/20 text-purple-600 dark:text-purple-400'
                            : 'bg-teal-500/10 border-teal-500/20 text-teal-600 dark:text-teal-400'
                        }`}>
                          {isAdmin ? <Shield className="w-3 h-3" /> : null}
                          <span>{u.role}</span>
                        </span>
                      </td>

                      {/* Created date */}
                      <td className="px-6 py-4 text-xs text-slate-400">
                        {new Date(u.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>

                      {/* Controls */}
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center">
                          <button
                            onClick={() => setDeleteUserId(u._id)}
                            disabled={isSelf}
                            className={`p-1.5 border border-red-200 dark:border-red-950/40 text-red-500 rounded-lg transition-colors ${
                              isSelf
                                ? 'opacity-30 cursor-not-allowed'
                                : 'hover:bg-red-50 dark:hover:bg-red-950/20'
                            }`}
                            title={isSelf ? 'Cannot delete yourself' : 'Delete user'}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete User Safeguard confirmation modal */}
      {deleteUserId && (
        <>
          <div className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs" onClick={() => setDeleteUserId(null)} />
          <div className="fixed inset-x-4 top-[30%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-md z-50 bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl shadow-2xl p-6 animate-fadeIn">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
              Confirm Account Deletion
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Are you absolutely sure you want to delete this user? Deleting this user will permanently clear their birth records, query log history, and saved gemstone favorites.
            </p>
            <div className="mt-5 flex justify-end space-x-3">
              <button onClick={() => setDeleteUserId(null)} className="btn-secondary text-xs py-2 px-4 rounded-xl">
                Cancel
              </button>
              <button onClick={handleDeleteUser} className="bg-red-650 hover:bg-red-750 text-white font-bold text-xs py-2 px-4 rounded-xl transition-all">
                Delete Account
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default UserManagement;
