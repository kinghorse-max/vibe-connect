import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import { adminApi } from '../lib/adminApi';
import toast from 'react-hot-toast';
import {
  UserIcon,
  ArrowRightOnRectangleIcon,
  UserPlusIcon,
  DocumentTextIcon,
  CalendarIcon,
  StarIcon,
  ChatBubbleLeftIcon,
  ShieldCheckIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const AdminActivity = () => {
  const [activities, setActivities] = useState([]);
  const [activityStats, setActivityStats] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    fetchData();
    
    // Auto-refresh every 10 seconds
    let interval;
    if (autoRefresh) {
      interval = setInterval(fetchData, 10000);
    }
    
    return () => clearInterval(interval);
  }, [filter, autoRefresh]);

  const fetchData = async () => {
    try {
      const [activitiesRes, statsRes, onlineRes] = await Promise.all([
        adminApi.getRecentActivities({ limit: 50, type: filter }),
        adminApi.getActivityStats(),
        adminApi.getOnlineUsers()
      ]);
      
      setActivities(activitiesRes.data.activities);
      setActivityStats(statsRes.data.stats);
      setOnlineUsers(onlineRes.data.users);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load activity data');
      console.error(error);
      setLoading(false);
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'login': return ArrowRightOnRectangleIcon;
      case 'register': return UserPlusIcon;
      case 'post_created': return DocumentTextIcon;
      case 'booking_created': return CalendarIcon;
      case 'review_created': return StarIcon;
      case 'message_sent': return ChatBubbleLeftIcon;
      case 'user_verified': return ShieldCheckIcon;
      default: return UserIcon;
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'login': return 'text-green-500 bg-green-500/10';
      case 'register': return 'text-blue-500 bg-blue-500/10';
      case 'post_created': return 'text-purple-500 bg-purple-500/10';
      case 'booking_created': return 'text-yellow-500 bg-yellow-500/10';
      case 'review_created': return 'text-orange-500 bg-orange-500/10';
      case 'message_sent': return 'text-cyan-500 bg-cyan-500/10';
      case 'user_verified': return 'text-green-500 bg-green-500/10';
      case 'user_banned': return 'text-red-500 bg-red-500/10';
      default: return 'text-gray-500 bg-gray-500/10';
    }
  };

  const formatTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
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

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-poppins font-bold bg-gradient-neon bg-clip-text text-transparent">
              Real-Time Activity Monitor
            </h1>
            <p className="text-text-muted mt-1">Live platform activity and user monitoring</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`px-4 py-2 rounded-lg transition-all ${
                autoRefresh ? 'bg-green-500/20 text-green-500' : 'bg-dark-card text-text-muted'
              }`}
            >
              {autoRefresh ? '● Auto-Refresh ON' : '○ Auto-Refresh OFF'}
            </button>
            <button
              onClick={fetchData}
              className="btn-gradient px-4 py-2 rounded-lg"
            >
              Refresh Now
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        {activityStats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-dark p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-muted text-sm">Online Now</p>
                  <p className="text-3xl font-bold text-green-500 mt-1">
                    {activityStats.onlineNow}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card-dark p-6"
            >
              <p className="text-text-muted text-sm">Active (24h)</p>
              <p className="text-3xl font-bold text-neon-purple mt-1">
                {activityStats.activeUsers}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card-dark p-6"
            >
              <p className="text-text-muted text-sm">Today's Activities</p>
              <p className="text-3xl font-bold text-blue-500 mt-1">
                {activityStats.todayActivities}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card-dark p-6"
            >
              <p className="text-text-muted text-sm">Recent Logins</p>
              <p className="text-3xl font-bold text-yellow-500 mt-1">
                {activityStats.recentLogins.length}
              </p>
            </motion.div>
          </div>
        )}

        {/* Online Users */}
        {onlineUsers.length > 0 && (
          <div className="card-dark p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              Online Users ({onlineUsers.length})
            </h2>
            <div className="flex flex-wrap gap-3">
              {onlineUsers.slice(0, 10).map((user) => (
                <motion.div
                  key={user._id}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 bg-dark-bg px-3 py-2 rounded-lg"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs text-text-muted">
                      {formatTimeAgo(user.lastActive)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Activity Filters */}
        <div className="card-dark p-4">
          <div className="flex gap-2 overflow-x-auto">
            {['all', 'login', 'register', 'post_created', 'booking_created', 'message_sent'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap capitalize transition-all ${
                  filter === type
                    ? 'bg-gradient-neon text-white'
                    : 'bg-dark-bg text-text-secondary hover:bg-dark-border'
                }`}
              >
                {type.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card-dark">
          <div className="p-6 border-b border-dark-border">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <ClockIcon className="w-6 h-6 text-neon-purple" />
              Recent Activity
            </h2>
          </div>
          
          <div className="divide-y divide-dark-border max-h-[600px] overflow-y-auto">
            {activities.map((activity, index) => {
              const Icon = getActivityIcon(activity.type);
              const colorClass = getActivityColor(activity.type);
              
              return (
                <motion.div
                  key={activity._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 hover:bg-dark-bg transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colorClass}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="font-semibold">{activity.description}</p>
                          <div className="flex items-center gap-3 mt-1">
                            {activity.user && (
                              <div className="flex items-center gap-2">
                                <img
                                  src={activity.user.avatar}
                                  alt={activity.user.name}
                                  className="w-5 h-5 rounded-full"
                                />
                                <span className="text-sm text-text-muted">
                                  {activity.user.name}
                                </span>
                              </div>
                            )}
                            <span className="text-xs text-text-muted capitalize">
                              {activity.type.replace('_', ' ')}
                            </span>
                          </div>
                        </div>
                        
                        <span className="text-xs text-text-muted whitespace-nowrap">
                          {formatTimeAgo(activity.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminActivity;
