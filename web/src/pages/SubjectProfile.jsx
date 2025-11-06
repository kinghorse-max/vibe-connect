import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { subjectsApi, postsApi, reviewsApi } from '../lib/api';
import { StarIcon, MapPinIcon, PhoneIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/solid';
import { HeartIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const SubjectProfile = () => {
  const { id } = useParams();
  const [subject, setSubject] = useState(null);
  const [posts, setPosts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [activeTab, setActiveTab] = useState('posts');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubjectProfile();
  }, [id]);

  const fetchSubjectProfile = async () => {
    try {
      setLoading(true);
      const response = await subjectsApi.getById(id);
      setSubject(response.data.subject);
      setPosts(response.data.posts || []);
      setReviews(response.data.reviews || []);
    } catch (error) {
      toast.error('Failed to load profile');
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

  if (!subject) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-text-muted">Subject not found</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="card-dark p-6">
          <div className="flex items-start gap-4 mb-4">
            <img
              src={subject.avatar}
              alt={subject.name}
              className="w-24 h-24 rounded-full object-cover ring-4 ring-neon-purple"
            />
            <div className="flex-1">
              <h1 className="text-2xl font-poppins font-bold">{subject.name}</h1>
              <p className="text-text-muted capitalize mb-2">
                {subject.subjectType?.replace('_', ' ')}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-yellow-500">
                  <StarIcon className="w-5 h-5" />
                  <span className="font-semibold">{subject.rating?.toFixed(1) || 0}</span>
                  <span className="text-xs text-text-muted">({subject.reviewCount || 0})</span>
                </div>
                {subject.location?.city && (
                  <div className="flex items-center gap-1 text-text-muted text-sm">
                    <MapPinIcon className="w-4 h-4" />
                    {subject.location.city}
                  </div>
                )}
              </div>
            </div>
          </div>

          {subject.bio && (
            <p className="text-text-secondary mb-4">{subject.bio}</p>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Link
              to={`/book/${subject._id}`}
              className="btn-gradient flex-1 py-3 rounded-xl font-semibold text-center"
            >
              Book Now
            </Link>
            <Link
              to={`/messages?userId=${subject._id}`}
              className="bg-dark-border p-3 rounded-xl hover:bg-dark-border/70 transition-colors"
            >
              <ChatBubbleLeftIcon className="w-6 h-6 text-neon-purple" />
            </Link>
            <button className="bg-dark-border p-3 rounded-xl hover:bg-dark-border/70 transition-colors">
              <HeartIcon className="w-6 h-6 text-neon-pink" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-dark-border">
          {['posts', 'reviews', 'about'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-semibold capitalize transition-colors ${
                activeTab === tab
                  ? 'text-neon-purple border-b-2 border-neon-purple'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'posts' && (
            <div className="grid grid-cols-3 gap-2">
              {posts.map(post => (
                <div key={post._id} className="aspect-square">
                  <img
                    src={post.media?.[0]?.url || 'https://via.placeholder.com/300'}
                    alt={post.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {reviews.map(review => (
                <div key={review._id} className="card-dark p-4">
                  <div className="flex items-start gap-3">
                    <img
                      src={review.user.avatar}
                      alt={review.user.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">{review.user.name}</p>
                      <div className="flex items-center gap-1 my-1">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? 'text-yellow-500' : 'text-dark-border'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-text-secondary text-sm">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'about' && (
            <div className="card-dark p-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Contact</h3>
                {subject.phone && (
                  <div className="flex items-center gap-2 text-text-secondary">
                    <PhoneIcon className="w-5 h-5 text-neon-purple" />
                    <span>{subject.phone}</span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-text-secondary">{subject.location?.city || 'Not specified'}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default SubjectProfile;
