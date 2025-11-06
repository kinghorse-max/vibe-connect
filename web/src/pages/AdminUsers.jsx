import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import { adminApi } from '../lib/adminApi';
import toast from 'react-hot-toast';
import {
  MagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon,
  TrashIcon,
  ShieldCheckIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, pages: 0 });
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, [filter, pagination.page]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const params = {
        page: pagination.page,
        limit: pagination.limit,
        userType: filter
      };
      if (search) params.search = search;

      const response = await adminApi.getAllUsers(params);
      setUsers(response.data.users);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Failed to load users');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination({ ...pagination, page: 1 });
    fetchUsers();
  };

  const handleVerifyUser = async (userId, currentStatus) => {
    try {
      await adminApi.updateUserStatus(userId, { verified: !currentStatus });
      toast.success(`User ${!currentStatus ? 'verified' : 'unverified'} successfully`);
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  const handleBanUser = async (userId, currentStatus) => {
    try {
      await adminApi.updateUserStatus(userId, { isAvailable: !currentStatus });
      toast.success(`User ${!currentStatus ? 'unbanned' : 'banned'} successfully`);
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }

    try {
      await adminApi.deleteUser(userId);
      toast.success('User deleted successfully');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to delete user');
    }
  };

  if (loading && users.length === 0) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="w-12 h-12 mx-auto border-4 border-neon-purple border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-poppins font-bold bg-gradient-neon bg-clip-text text-transparent">
            User Management
          </h1>
          <p className="text-text-muted mt-1">Manage all platform users</p>
        </div>

        {/* Filters & Search */}
        <div className="card-dark p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Filter Tabs */}
            <div className="flex gap-2">
              {['all', 'user', 'subject'].map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setFilter(type);
                    setPagination({ ...pagination, page: 1 });
                  }}
                  className={`px-4 py-2 rounded-lg capitalize transition-all ${
                    filter === type
                      ? 'bg-gradient-neon text-white'
                      : 'bg-dark-bg text-text-secondary hover:bg-dark-border'
                  }`}
                >
                  {type === 'all' ? 'All Users' : type === 'user' ? 'Customers' : 'Providers'}
                </button>
              ))}
            </div>

            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1 flex gap-2">
              <div className="relative flex-1">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name or email..."
                  className="input-dark w-full pl-10"
                />
              </div>
              <button type="submit" className="btn-gradient px-6 py-2 rounded-lg">
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-sm text-text-muted">
          <p>
            Showing {users.length} of {pagination.total} users
          </p>
          <p>
            Page {pagination.page} of {pagination.pages}
          </p>
        </div>

        {/* Users Table */}
        <div className="card-dark overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-dark-bg">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Joined
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-text-muted uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border">
                {users.map((user) => (
                  <motion.tr
                    key={user._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-dark-bg transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold">{user.name}</p>
                          <p className="text-sm text-text-muted">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.userType === 'subject'
                          ? 'bg-neon-purple/20 text-neon-purple'
                          : 'bg-blue-500/20 text-blue-500'
                      }`}>
                        {user.userType === 'subject' ? 'Provider' : 'Customer'}
                      </span>
                      {user.subjectType && (
                        <span className="ml-2 text-xs text-text-muted capitalize">
                          ({user.subjectType.replace('_', ' ')})
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        {user.verified && (
                          <span className="flex items-center gap-1 text-xs text-green-500">
                            <CheckCircleIcon className="w-4 h-4" />
                            Verified
                          </span>
                        )}
                        {!user.isAvailable && (
                          <span className="flex items-center gap-1 text-xs text-red-500">
                            <XCircleIcon className="w-4 h-4" />
                            Banned
                          </span>
                        )}
                        {!user.verified && user.isAvailable && (
                          <span className="text-xs text-yellow-500">Unverified</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex items-center justify-end gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleVerifyUser(user._id, user.verified)}
                          className={`p-2 rounded-lg ${
                            user.verified
                              ? 'bg-yellow-500/20 text-yellow-500'
                              : 'bg-green-500/20 text-green-500'
                          }`}
                          title={user.verified ? 'Unverify' : 'Verify'}
                        >
                          <ShieldCheckIcon className="w-5 h-5" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleBanUser(user._id, user.isAvailable)}
                          className={`p-2 rounded-lg ${
                            user.isAvailable
                              ? 'bg-red-500/20 text-red-500'
                              : 'bg-green-500/20 text-green-500'
                          }`}
                          title={user.isAvailable ? 'Ban' : 'Unban'}
                        >
                          <XCircleIcon className="w-5 h-5" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleDeleteUser(user._id)}
                          className="p-2 rounded-lg bg-red-500/20 text-red-500"
                          title="Delete User"
                        >
                          <TrashIcon className="w-5 h-5" />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
              disabled={pagination.page === 1}
              className="px-4 py-2 rounded-lg bg-dark-card disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-text-muted">
              Page {pagination.page} of {pagination.pages}
            </span>
            <button
              onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
              disabled={pagination.page === pagination.pages}
              className="px-4 py-2 rounded-lg bg-dark-card disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminUsers;
