import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { bookingsApi, postsApi } from '../lib/api';
import { useAuthStore } from '../store/authStore';
import { 
  CalendarIcon, 
  ChatBubbleLeftIcon, 
  StarIcon,
  EyeIcon,
  PlusCircleIcon
} from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState([]);
  const [posts, setPosts] = useState([]);
  const [stats, setStats] = useState({
    pending: 0,
    accepted: 0,
    completed: 0,
    totalViews: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [bookingsRes, postsRes] = await Promise.all([
        bookingsApi.getSubjectBookings(),
        postsApi.getAll({ author: user._id })
      ]);

      const bookingsData = bookingsRes.data.bookings;
      setBookings(bookingsData);
      setPosts(postsRes.data.posts);

      // Calculate stats
      const pending = bookingsData.filter(b => b.status === 'pending').length;
      const accepted = bookingsData.filter(b => b.status === 'accepted').length;
      const completed = bookingsData.filter(b => b.status === 'completed').length;
      const totalViews = postsRes.data.posts.reduce((sum, post) => sum + (post.views || 0), 0);

      setStats({ pending, accepted, completed, totalViews });
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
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

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-poppins font-bold">Dashboard</h1>
          <Link
            to="/create-post"
            className="btn-gradient px-6 py-2 rounded-xl font-semibold flex items-center gap-2"
          >
            <PlusCircleIcon className="w-5 h-5" />
            New Post
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="card-dark p-4">
            <div className="flex items-center gap-3 mb-2">
              <CalendarIcon className="w-8 h-8 text-yellow-500" />
              <span className="text-2xl font-bold">{stats.pending}</span>
            </div>
            <p className="text-text-muted text-sm">Pending Bookings</p>
          </div>

          <div className="card-dark p-4">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircleIcon className="w-8 h-8 text-green-500" />
              <span className="text-2xl font-bold">{stats.accepted}</span>
            </div>
            <p className="text-text-muted text-sm">Accepted Bookings</p>
          </div>

          <div className="card-dark p-4">
            <div className="flex items-center gap-3 mb-2">
              <StarIcon className="w-8 h-8 text-neon-purple" />
              <span className="text-2xl font-bold">{stats.completed}</span>
            </div>
            <p className="text-text-muted text-sm">Completed</p>
          </div>

          <div className="card-dark p-4">
            <div className="flex items-center gap-3 mb-2">
              <EyeIcon className="w-8 h-8 text-neon-pink" />
              <span className="text-2xl font-bold">{stats.totalViews}</span>
            </div>
            <p className="text-text-muted text-sm">Total Views</p>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="card-dark p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-poppins font-semibold">Recent Bookings</h2>
            <Link to="/manage-bookings" className="text-neon-purple hover:text-neon-pink text-sm font-semibold">
              View All
            </Link>
          </div>

          {bookings.length === 0 ? (
            <p className="text-text-muted text-center py-8">No bookings yet</p>
          ) : (
            <div className="space-y-3">
              {bookings.slice(0, 5).map(booking => (
                <div key={booking._id} className="flex items-center justify-between p-4 bg-dark-bg rounded-xl">
                  <div className="flex items-center gap-3">
                    <img
                      src={booking.user.avatar}
                      alt={booking.user.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold">{booking.user.name}</p>
                      <p className="text-sm text-text-muted capitalize">{booking.eventType}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{new Date(booking.eventDate).toLocaleDateString()}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                      booking.status === 'accepted' ? 'bg-green-500/20 text-green-500' :
                      'bg-neon-purple/20 text-neon-purple'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Posts */}
        <div className="card-dark p-6">
          <h2 className="text-xl font-poppins font-semibold mb-4">Your Posts</h2>
          {posts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-text-muted mb-4">No posts yet</p>
              <Link to="/create-post" className="btn-gradient px-6 py-2 rounded-xl font-semibold inline-block">
                Create Your First Post
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {posts.slice(0, 6).map(post => (
                <div key={post._id} className="relative aspect-square">
                  <img
                    src={post.media?.[0]?.url || 'https://via.placeholder.com/300'}
                    alt={post.title}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl flex items-end p-3">
                    <div className="text-white">
                      <p className="font-semibold text-sm">{post.title}</p>
                      <div className="flex items-center gap-2 text-xs mt-1">
                        <span className="flex items-center gap-1">
                          <EyeIcon className="w-4 h-4" />
                          {post.views || 0}
                        </span>
                        <span className="flex items-center gap-1">
                          ❤️ {post.likes?.length || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
