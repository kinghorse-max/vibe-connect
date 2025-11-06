import { useState } from 'react';
import Layout from '../components/Layout';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRightOnRectangleIcon, 
  PencilIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Profile Header */}
        <div className="card-dark p-6">
          <div className="flex items-start gap-4">
            <div className="relative">
              <img
                src={user?.avatar || 'https://via.placeholder.com/150'}
                alt={user?.name}
                className="w-24 h-24 rounded-full object-cover ring-4 ring-neon-purple"
              />
              {editing && (
                <button className="absolute bottom-0 right-0 bg-neon-purple p-2 rounded-full">
                  <PencilIcon className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex-1">
              <h1 className="text-2xl font-poppins font-bold mb-1">{user?.name}</h1>
              <p className="text-text-muted capitalize mb-3">
                {user?.userType === 'subject' 
                  ? user?.subjectType?.replace('_', ' ') 
                  : 'Entertainment Seeker'
                }
              </p>

              {user?.bio && (
                <p className="text-text-secondary text-sm">{user.bio}</p>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-6 space-y-3">
            {user?.email && (
              <div className="flex items-center gap-3 text-text-secondary">
                <EnvelopeIcon className="w-5 h-5 text-neon-purple" />
                <span>{user.email}</span>
              </div>
            )}
            {user?.phone && (
              <div className="flex items-center gap-3 text-text-secondary">
                <PhoneIcon className="w-5 h-5 text-neon-purple" />
                <span>{user.phone}</span>
              </div>
            )}
            {user?.location?.city && (
              <div className="flex items-center gap-3 text-text-secondary">
                <MapPinIcon className="w-5 h-5 text-neon-purple" />
                <span>{user.location.city}</span>
              </div>
            )}
          </div>

          {/* Stats */}
          {user?.userType === 'subject' && (
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-dark-border">
              <div className="text-center">
                <p className="text-2xl font-bold bg-gradient-neon bg-clip-text text-transparent">
                  {user?.rating?.toFixed(1) || 0}
                </p>
                <p className="text-xs text-text-muted mt-1">Rating</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold bg-gradient-neon bg-clip-text text-transparent">
                  {user?.reviewCount || 0}
                </p>
                <p className="text-xs text-text-muted mt-1">Reviews</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold bg-gradient-neon bg-clip-text text-transparent">
                  {user?.followers?.length || 0}
                </p>
                <p className="text-xs text-text-muted mt-1">Followers</p>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={() => setEditing(!editing)}
            className="w-full bg-dark-card hover:bg-dark-border p-4 rounded-xl flex items-center justify-between transition-colors"
          >
            <span className="font-semibold">Edit Profile</span>
            <PencilIcon className="w-5 h-5 text-neon-purple" />
          </button>

          <button
            onClick={handleLogout}
            className="w-full bg-dark-card hover:bg-neon-pink/10 p-4 rounded-xl flex items-center justify-between transition-colors text-neon-pink"
          >
            <span className="font-semibold">Logout</span>
            <ArrowRightOnRectangleIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
