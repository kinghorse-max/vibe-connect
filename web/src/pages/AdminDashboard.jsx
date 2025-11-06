import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import { adminApi } from '../lib/adminApi';
import toast from 'react-hot-toast';
import {
  UsersIcon,
  UserGroupIcon,
  DocumentTextIcon,
  CalendarIcon,
  StarIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ServerIcon
} from '@heroicons/react/24/solid';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [health, setHealth] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    
    // Auto-refresh online users every 30 seconds
    const interval = setInterval(fetchOnlineUsers, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, healthRes, onlineRes] = await Promise.all([
        adminApi.getDashboardStats(),
        adminApi.getSystemHealth(),
        adminApi.getOnlineUsers()
      ]);
      setStats(statsRes.data.stats);
      setHealth(healthRes.data.health);
      setOnlineUsers(onlineRes.data.users);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOnlineUsers = async () => {
    try {
      const response = await adminApi.getOnlineUsers();
      setOnlineUsers(response.data.users);
    } catch (error) {
      console.error('Failed to fetch online users', error);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="w-12 h-12 mx-auto border-4 border-neon-purple border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );
  }

  const StatCard = ({ icon: Icon, label, value, color, link }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card-dark p-6"
    >
      <Link to={link || '#'}>
        <div className="flex items-center justify-between mb-3">
          <Icon className={`w-10 h-10 ${color}`} />
          <span className="text-3xl font-bold bg-gradient-neon bg-clip-text text-transparent">
            {value}
          </span>
        </div>
        <p className="text-text-muted">{label}</p>
      </Link>
    </motion.div>
  );

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <motion.h1 
              className="text-3xl font-poppins font-bold bg-gradient-neon bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              Admin Dashboard
            </motion.h1>
            <p className="text-text-muted mt-1">Platform Overview & Management</p>
          </div>
          <Link
            to="/admin/users"
            className="btn-gradient px-6 py-2 rounded-xl font-semibold"
          >
            Manage Users
          </Link>
        </div>

        {/* System Health */}
        {health && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-dark p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ServerIcon className="w-6 h-6 text-green-500" />
                <div>
                  <p className="font-semibold">System Status</p>
                  <p className="text-sm text-text-muted">
                    Database: {health.database} • Uptime: {Math.floor(health.uptime / 60)}m
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-500 text-sm font-semibold">
                {health.status}
              </span>
            </div>
          </motion.div>
        )}

        {/* Overview Stats */}
        {stats && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard
                icon={UsersIcon}
                label="Total Users"
                value={stats.overview.totalUsers}
                color="text-neon-purple"
                link="/admin/users"
              />
              <StatCard
                icon={UserGroupIcon}
                label="Providers"
                value={stats.overview.totalProviders}
                color="text-neon-pink"
                link="/admin/users?type=subject"
              />
              <StatCard
                icon={DocumentTextIcon}
                label="Total Posts"
                value={stats.overview.totalPosts}
                color="text-blue-500"
                link="/admin/posts"
              />
              <StatCard
                icon={CalendarIcon}
                label="Total Bookings"
                value={stats.overview.totalBookings}
                color="text-yellow-500"
                link="/admin/bookings"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard
                icon={StarIcon}
                label="Reviews"
                value={stats.overview.totalReviews}
                color="text-orange-500"
              />
              <StatCard
                icon={CurrencyDollarIcon}
                label="Total Revenue"
                value={`${stats.overview.totalRevenue.toLocaleString()} TZS`}
                color="text-green-500"
              />
              <StatCard
                icon={ArrowTrendingUpIcon}
                label="New Users (7d)"
                value={stats.overview.newUsers}
                color="text-cyan-500"
              />
              <StatCard
                icon={CalendarIcon}
                label="Pending Bookings"
                value={stats.bookings.pending}
                color="text-yellow-500"
                link="/admin/bookings?status=pending"
              />
            </div>

            {/* Booking Status Breakdown */}
            <div className="card-dark p-6">
              <h2 className="text-xl font-poppins font-semibold mb-4">Booking Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-yellow-500/10 rounded-xl">
                  <p className="text-3xl font-bold text-yellow-500">{stats.bookings.pending}</p>
                  <p className="text-sm text-text-muted mt-1">Pending</p>
                </div>
                <div className="text-center p-4 bg-green-500/10 rounded-xl">
                  <p className="text-3xl font-bold text-green-500">{stats.bookings.accepted}</p>
                  <p className="text-sm text-text-muted mt-1">Accepted</p>
                </div>
                <div className="text-center p-4 bg-neon-purple/10 rounded-xl">
                  <p className="text-3xl font-bold text-neon-purple">{stats.bookings.completed}</p>
                  <p className="text-sm text-text-muted mt-1">Completed</p>
                </div>
                <div className="text-center p-4 bg-red-500/10 rounded-xl">
                  <p className="text-3xl font-bold text-red-500">{stats.bookings.cancelled}</p>
                  <p className="text-sm text-text-muted mt-1">Cancelled</p>
                </div>
              </div>
            </div>

            {/* Category Distribution */}
            {stats.trends.categoryStats && stats.trends.categoryStats.length > 0 && (
              <div className="card-dark p-6">
                <h2 className="text-xl font-poppins font-semibold mb-4">Provider Categories</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {stats.trends.categoryStats.map((cat) => (
                    <div key={cat._id} className="p-4 bg-dark-bg rounded-xl">
                      <p className="text-2xl font-bold capitalize">{cat.count}</p>
                      <p className="text-sm text-text-muted mt-1 capitalize">
                        {cat._id.replace('_', ' ')}s
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Online Users */}
            {onlineUsers.length > 0 && (
              <div className="card-dark p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-poppins font-semibold flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    Online Now ({onlineUsers.length})
                  </h2>
                  <Link
                    to="/admin/activity"
                    className="text-neon-purple hover:text-neon-pink text-sm font-semibold"
                  >
                    View All Activity →
                  </Link>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {onlineUsers.slice(0, 8).map((user) => (
                    <motion.div
                      key={user._id}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 bg-dark-bg p-3 rounded-lg"
                    >
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{user.name}</p>
                        <p className="text-xs text-text-muted capitalize">
                          {user.userType === 'subject' ? 'Provider' : 'User'}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="card-dark p-6">
              <h2 className="text-xl font-poppins font-semibold mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Link
                  to="/admin/users"
                  className="p-4 bg-dark-bg rounded-xl hover:bg-dark-border transition-colors text-center"
                >
                  <UsersIcon className="w-8 h-8 mx-auto mb-2 text-neon-purple" />
                  <p className="text-sm font-semibold">Manage Users</p>
                </Link>
                <Link
                  to="/admin/posts"
                  className="p-4 bg-dark-bg rounded-xl hover:bg-dark-border transition-colors text-center"
                >
                  <DocumentTextIcon className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                  <p className="text-sm font-semibold">View Posts</p>
                </Link>
                <Link
                  to="/admin/bookings"
                  className="p-4 bg-dark-bg rounded-xl hover:bg-dark-border transition-colors text-center"
                >
                  <CalendarIcon className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                  <p className="text-sm font-semibold">View Bookings</p>
                </Link>
                <Link
                  to="/admin/activity"
                  className="p-4 bg-dark-bg rounded-xl hover:bg-dark-border transition-colors text-center"
                >
                  <ArrowTrendingUpIcon className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <p className="text-sm font-semibold">Activity Monitor</p>
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default AdminDashboard;
