import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { postsApi } from '../lib/api';
import toast from 'react-hot-toast';
import { HeartIcon, MapPinIcon, EyeIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All', emoji: '🎉' },
    { id: 'dj', label: 'DJs', emoji: '🎧' },
    { id: 'club_bar', label: 'Clubs/Bars', emoji: '🍾' },
    { id: 'wedding_hall', label: 'Halls', emoji: '💒' },
    { id: 'dancer', label: 'Dancers', emoji: '💃' },
  ];

  useEffect(() => {
    fetchPosts();
  }, [filter]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const params = filter !== 'all' ? { category: filter } : {};
      const response = await postsApi.getAll(params);
      setPosts(response.data.posts);
    } catch (error) {
      toast.error('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      await postsApi.like(postId);
      setPosts(posts.map(post => {
        if (post._id === postId) {
          const isLiked = post.likes.includes(post._id);
          return {
            ...post,
            likes: isLiked 
              ? post.likes.filter(id => id !== post._id)
              : [...post.likes, post._id]
          };
        }
        return post;
      }));
    } catch (error) {
      toast.error('Failed to like post');
    }
  };

  return (
    <Layout>
      {/* Category Filter */}
      <div className="mb-6 overflow-x-auto pb-2">
        <div className="flex gap-3">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                filter === cat.id
                  ? 'bg-gradient-neon text-white shadow-neon'
                  : 'bg-dark-card text-text-secondary hover:bg-dark-border'
              }`}
            >
              <span className="mr-2">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Feed */}
      {loading ? (
        <div className="text-center py-12">
          <div className="w-12 h-12 mx-auto border-4 border-neon-purple border-t-transparent rounded-full animate-spin" />
          <p className="text-text-muted mt-4">Loading entertainment...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-text-muted text-lg">No posts found</p>
          <p className="text-text-muted mt-2">Check back later for new entertainment options!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map(post => (
            <div key={post._id} className="card-dark overflow-hidden">
              {/* Post Header */}
              <Link to={`/subject/${post.author._id}`} className="flex items-center gap-3 p-4">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="font-semibold">{post.author.name}</p>
                  <p className="text-sm text-text-muted flex items-center gap-1">
                    <MapPinIcon className="w-4 h-4" />
                    {post.location?.city || 'Location not set'}
                  </p>
                </div>
              </Link>

              {/* Post Image */}
              {post.media && post.media.length > 0 && (
                <img
                  src={post.media[0].url}
                  alt={post.title}
                  className="w-full h-80 object-cover"
                />
              )}

              {/* Post Actions */}
              <div className="p-4">
                <div className="flex items-center gap-4 mb-3">
                  <button
                    onClick={() => handleLike(post._id)}
                    className="flex items-center gap-2 hover:scale-110 transition-transform"
                  >
                    {post.likes?.includes(post._id) ? (
                      <HeartSolidIcon className="w-6 h-6 text-neon-pink" />
                    ) : (
                      <HeartIcon className="w-6 h-6 text-text-secondary" />
                    )}
                    <span className="text-sm">{post.likes?.length || 0}</span>
                  </button>
                  <div className="flex items-center gap-2 text-text-muted">
                    <EyeIcon className="w-5 h-5" />
                    <span className="text-sm">{post.views || 0}</span>
                  </div>
                </div>

                {/* Post Content */}
                <h3 className="font-poppins font-semibold text-lg mb-2">{post.title}</h3>
                <p className="text-text-secondary text-sm mb-3 line-clamp-2">
                  {post.description}
                </p>

                {/* Price & Book Button */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold bg-gradient-neon bg-clip-text text-transparent">
                      {post.price?.amount?.toLocaleString()} {post.price?.currency || 'TZS'}
                    </span>
                    <span className="text-text-muted text-sm ml-2">
                      / {post.price?.priceType?.replace('_', ' ')}
                    </span>
                  </div>
                  <Link
                    to={`/book/${post.author._id}`}
                    className="btn-gradient px-6 py-2 rounded-lg font-semibold"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default Home;
